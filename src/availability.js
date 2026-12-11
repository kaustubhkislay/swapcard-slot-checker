import myAvailability from "./my-availability.graphql";
import attendeeAtTime from "./attendee-at-time.graphql";
import filterTimes from "./filter-times.graphql";
import { agendaConflicts, availableSlots, cardParticipant, read, validSlot } from "./swapcard.js";

const day = 86400000;
const isoDay = date => new Date(date).toISOString().slice(0, 10);
const interval = slot => Date.parse(slot.starts) + "/" + Date.parse(slot.ends);
let cached;

export function forgetAvailability() { cached = null; }

// This is the signed-in person's Manage availability timetable. Each page
// identifies the next date with slots, including dates beyond the first window.
async function mySlots(ctx, signal, fresh) {
  const eventId = ctx.listVariables.eventId;
  const self = ctx.participantIds.find(id => id !== ctx.listVariables.peopleIds[0]);
  const key = JSON.stringify([eventId, self, ctx.timeZone]);
  if (!fresh && cached?.key === key && cached.client === ctx.client && Date.now() - cached.time < 30000) return cached.slots;
  const result = new Map();
  let start = isoDay(Date.now() - day);
  while (start) {
    const variables = { eventId, timezone: ctx.timeZone, dateRange: { start, end: isoDay(Date.parse(start) + 87 * day) } };
    const data = await read(ctx, myAvailability, variables, signal);
    const viewer = data.event?.eventPerson;
    const page = viewer?.withEvent?.meetingSlotsByDayWithState;
    if (viewer?.id !== self || !Array.isArray(page?.slotsByDay) || !Object.hasOwn(page, "nextDay")) throw Error("Incomplete availability");
    for (const group of page.slotsByDay) {
      if (!Array.isArray(group?.slots)) throw Error("Incomplete day");
      for (const slot of group.slots) {
        if (!validSlot(slot) || !["AVAILABLE", "DISABLED", "BLOCKED_BY_MEETING"].includes(slot.state)) throw Error("Unknown availability");
        result.set(slot.id, slot);
      }
    }
    const next = page.nextDay == null ? null : isoDay(Date.parse(page.nextDay));
    if (next && next <= start) throw Error("Repeated availability page");
    start = next;
  }
  const slots = [...result.values()];
  cached = { key, slots, client: ctx.client, time: Date.now() };
  return slots;
}

export async function meetingOptions(ctx, signal, fresh = false) {
  const [offered, own] = await Promise.all([availableSlots(ctx, signal), mySlots(ctx, signal, fresh)]);
  const byTime = new Map(own.map(slot => [interval(slot), slot]));
  const offeredTimes = new Set(offered.slots.map(interval));
  const restrictions = own.filter(s => {
    if (s.state !== "BLOCKED_BY_MEETING") return s.state === "DISABLED";
    const meeting = s.blockingMeeting;
    // Ignore a known group or roundtable only when Swapcard offers the time.
    // An unidentified booking can still be a one-to-one.
    const participants = new Set(meeting?.participants?.map(p => p?.id).filter(Boolean));
    return !meeting?.roundtable?.id && participants.size <= 2;
  });
  function candidate(slot) {
    if (!byTime.has(interval(slot))) return { slot, unknown: true };
    const overlaps = restrictions.filter(s => Date.parse(s.starts) < Date.parse(slot.ends) && Date.parse(slot.starts) < Date.parse(s.ends));
    return { slot, disabled: overlaps.some(s => s.state === "DISABLED"), meetings: overlaps.map(s => s.blockingMeeting) };
  }
  return {
    partial: offered.partial,
    offered: offered.slots.map(candidate).filter(c => !c.disabled),
    booked: restrictions.filter(s => s.state === "BLOCKED_BY_MEETING" && !offeredTimes.has(interval(s)))
      .map(candidate).filter(c => !c.disabled && Date.parse(c.slot.starts) > Date.now())
  };
}

function meetingName(meeting, self, guest) {
  const people = meeting?.participants?.map(p => p?.person);
  if (!meeting?.id || meeting.roundtable || people?.length !== 2 || !people.some(p => p?.id === self)) return null;
  const other = people.find(p => p?.id && p.id !== self);
  if (!other || other.id === guest) return null;
  const name = [other.firstName, other.lastName].filter(Boolean).join(" ");
  return name && "Your one-to-one with " + name;
}

export async function checkCandidate(ctx, candidate, signal) {
  if (candidate.unknown) throw Error("Time missing from your availability");
  const { slot, meetings } = candidate;
  const guest = ctx.listVariables.peopleIds[0];
  const self = ctx.participantIds.find(id => id !== guest);
  const labels = new Map();
  for (const meeting of meetings) {
    const label = meetingName(meeting, self, guest);
    if (!label) return { status: "conflict" };
    labels.set("meeting/" + meeting.id, label);
  }
  const conflicts = await agendaConflicts(ctx, slot, signal);
  let otherSessions = 0;
  for (const { owner, item } of conflicts) {
    if (item.__typename !== "Core_Planning") return { status: "conflict" };
    if (owner === guest) otherSessions++;
  }
  if (otherSessions) labels.set("guest", otherSessions === 1 ? "Their session · title private" : "Their sessions · titles private");
  if (!labels.size) return { status: "clear" };
  return { status: "conflict", alternative: { slot, kind: meetings.length ? "meeting" : "session", labels: [...labels.values()] } };
}

function peopleViewId() {
  const parts = location.pathname.split("/");
  if (parts[1] !== "event") return null;
  const prefix = "/event/" + parts[2] + "/people/";
  const path = location.pathname.startsWith(prefix) ? location.pathname :
    [...document.querySelectorAll('a[href*="/people/"]')].map(a => new URL(a.href))
      .find(url => url.origin === location.origin && url.pathname.startsWith(prefix))?.pathname;
  const id = path?.slice(prefix.length).split("/")[0];
  return id ? decodeURIComponent(id) : null;
}

// For a time missing from the pair's booking list, verify the guest through
// the attendee directory's "Available to meet" filter before showing a red option.
async function filterChoices(ctx, viewId, signal) {
  const choices = new Map(), cursors = new Set();
  let after = null;
  do {
    const { view } = await read(ctx, filterTimes, { viewId, after }, signal);
    const page = view?.availabilityFilter;
    if (view?.id !== viewId || !page) return choices;
    if (!Array.isArray(page.nodes) || !page.nodes.every(validSlot) || typeof page.pageInfo?.hasNextPage !== "boolean") throw Error("Incomplete availability filter");
    page.nodes.forEach(slot => choices.set(interval(slot), slot.id));
    if (!page.pageInfo.hasNextPage) break;
    after = page.pageInfo.endCursor;
    if (!after || cursors.has(after)) throw Error("Repeated filter page");
    cursors.add(after);
  } while (after);
  return choices;
}

async function guestAvailable(ctx, person, viewId, filterId, signal) {
  const search = [person.firstName, person.lastName].filter(Boolean).join(" ");
  if (!search) return false;
  const filters = [{ mustEventFiltersIn: [], mustHaveTimeSlotIds: [filterId] }];
  const cursors = new Set();
  let after = null;
  do {
    const { view } = await read(ctx, attendeeAtTime, { viewId, search, filters, after }, signal);
    const page = view?.people;
    if (view?.id !== viewId || !Array.isArray(page?.nodes) || typeof page.pageInfo?.hasNextPage !== "boolean") throw Error("Incomplete attendee filter");
    if (page.nodes.some(node => node.id === person.id)) return true;
    if (!page.pageInfo.hasNextPage) return false;
    after = page.pageInfo.endCursor;
    if (!after || cursors.has(after)) throw Error("Repeated attendee page");
    cursors.add(after);
  } while (after);
  return false;
}

export async function bookedAlternatives(ctx, booked, signal, person) {
  const viewId = peopleViewId();
  const options = [];
  if (!booked.length) return { options };
  try {
    const choices = viewId ? await filterChoices(ctx, viewId, signal) : new Map();
    if (choices.size) person ??= await cardParticipant(ctx, signal);
    for (const candidate of booked) {
      const filterId = choices.get(interval(candidate.slot));
      if (!filterId || !person) {
        const guest = ctx.listVariables.peopleIds[0];
        const self = ctx.participantIds.find(id => id !== guest);
        const labels = candidate.meetings.map(m => meetingName(m, self, guest));
        if (labels.length && labels.every(Boolean)) options.push({ slot: candidate.slot, kind: "unverified", labels: [...new Set(labels)] });
      } else if (await guestAvailable(ctx, person, viewId, filterId, signal)) {
        const { alternative } = await checkCandidate(ctx, candidate, signal);
        if (alternative) options.push(alternative);
      }
    }
    return { options };
  } catch (error) {
    if (signal.aborted) throw error;
    return { options, incomplete: true };
  }
}

export async function nextTime(ctx, signal, person) {
  const { offered, booked } = await meetingOptions(ctx, signal);
  const alternatives = [];
  for (const candidate of offered) {
    if (Date.parse(candidate.slot.starts) <= Date.now()) continue;
    const check = await checkCandidate(ctx, candidate, signal);
    if (Date.parse(candidate.slot.starts) <= Date.now()) continue;
    if (check.status === "clear") return { slot: candidate.slot };
    if (check.alternative) alternatives.push(check.alternative);
  }
  const { options, incomplete } = await bookedAlternatives(ctx, booked, signal, person);
  return { alternatives: alternatives.concat(options), incomplete };
}
