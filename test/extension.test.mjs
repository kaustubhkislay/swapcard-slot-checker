import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build } from "esbuild";
import { chromium } from "playwright-core";

const slots = Array.from({ length: 5 }, (_, index) => ({
  id: "slot-" + index,
  starts: new Date(Date.UTC(2026, 11, 12 + Math.floor(index / 3), 9 + index % 3)).toISOString(),
  ends: new Date(Date.UTC(2026, 11, 12 + Math.floor(index / 3), 9 + index % 3, 30)).toISOString()
}));
const row = (id, busy) => ({ participantId: id, conflicts: busy ? [{ __typename: "Core_Planning", id: "talk", title: "Talk" }] : [] });
let browser, profile, fixture;
before(async () => {
  fixture = (await build({ entryPoints: ["test/fixture.jsx"], bundle: true, write: false,
    define: { "process.env.NODE_ENV": '"production"' } })).outputFiles[0].text;
  profile = await mkdtemp(join(tmpdir(), "slot-checker-test-"));
  const ext = resolve("extension");
  browser = await chromium.launchPersistentContext(profile, {
    channel: "chromium", executablePath: process.env.CHROMIUM || undefined,
    headless: true, args: ["--disable-extensions-except=" + ext, "--load-extension=" + ext]
  });
});
after(async () => {
  await browser?.close();
  if (profile) await rm(profile, { recursive: true, force: true });
});

async function scenario(t, options = {}) {
  const page = await browser.newPage();
  t.after(() => page.close());
  page.setDefaultTimeout(4500);
  const checks = [], pages = [], people = [], errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const all = options.empty ? [] : options.slots ?? slots;
  await page.route("**/*", async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/fixture.js") return route.fulfill({ contentType: "text/javascript", body: fixture });
    if (path !== "/fixture-query") return route.fulfill({ contentType: "text/html", body: '<div id="app"></div><script src="/fixture.js"></script>' });
    const { operationName, variables, query } = route.request().postDataJSON();
    assert.doesNotMatch(query, /\bmutation\b/);
    if (operationName === "SlotCheckerMyAvailability") {
      const own = options.own ? options.own() : all.map(slot => ({ ...slot, state:"AVAILABLE", blockingMeeting:null }));
      return route.fulfill({json:{data:{event:{eventPerson:{id:"self",withEvent:{
        meetingSlotsByDayWithState:{nextDay:null, slotsByDay:[{slots:own}]}
      }}}}}});
    }
    if (operationName === "SlotCheckerFilterTimes") {
      return route.fulfill({json:{data:{view:{id:variables.viewId, availabilityFilter:options.noFilter ? null :
        {nodes:slots,pageInfo:{hasNextPage:false,endCursor:null}}}}}});
    }
    if (operationName === "SlotCheckerAttendeeAtTime") {
      const [id] = variables.filters[0].mustHaveTimeSlotIds;
      const nodes = id === options.guestBusy ? [] : [{id:variables.search}];
      return route.fulfill({json:{data:{view:{id:variables.viewId,people:{nodes,pageInfo:{hasNextPage:false,endCursor:null}}}}}});
    }
    if (operationName === "SlotCheckerCardPerson") {
      const id = variables.personId;
      people.push(id);
      return route.fulfill({ json: { data: { person: { __typename: "Core_EventPerson", id, userId: id, firstName: id, lastName: "", photoUrl: null,
        userInfo: { isSelf: false, isUser: true, hasReceivedRequest: false }, withEvent: { canMeet: id !== "unavailable", meetingInvitationsCount: 0 } } } } });
    }
    if (["ParticipantAgendaConflictsQuery", "SlotCheckerProfileConflicts"].includes(operationName)) {
      const { slotId, participantIds } = variables.input;
      checks.push({ slotId, participantIds });
      if (options.hold && participantIds.includes("guest")) await options.hold;
      const data = options.reply ? options.reply(slotId, participantIds, operationName) :
        { data: { conflictParticipants: slotId === "slot-1" ? [row("self", true)] :
          slotId === "slot-2" ? [row(participantIds[1], true)] : [] } };
      return route.fulfill({ json: data }).catch(() => {});
    }
    const native = operationName === "MeetSlotsAvailableQuery";
    assert.ok(native || operationName === "SlotCheckerAvailableTimes", operationName);
    if (!native) pages.push(variables.after);
    if (!native && options.pageError) return route.fulfill({ json: { errors: [{ message: "Page unavailable" }] } });
    const second = Boolean(variables.after);
    return route.fulfill({ json: { data: { event: { availableMeetingSlots: {
      totalCount: all.length, nodes: native ? all.slice(0, 4) : second ? all.slice(3) : all.slice(0, 3),
      pageInfo: { hasNextPage: !native && !second && all.length > 3, endCursor: "three" }
    } } } } });
  });
  await page.clock.setFixedTime(new Date("2026-12-11T12:00:00Z"));
  await page.goto("https://app.swapcard.com/event/test/" + (options.profile ? "person/guest" : options.cards ? "people/cards" : "people/list"));
  if (!options.profile && !options.cards) await page.getByRole("button", { name: "Meet", exact: true }).click();
  return { page, panel: page.locator("[data-swapcard-checker]"), profile: page.locator("[data-swapcard-profile-checker]"), checks, pages, people, errors };
}

const myMeeting = {id:"one", roundtable:null, participants:[
  {id:"p1",person:{id:"self",firstName:"Sam",lastName:"A"}},
  {id:"p2",person:{id:"colleague",firstName:"Alex",lastName:"Lee"}}
]};
const available = slot => ({...slot,state:"AVAILABLE",blockingMeeting:null});
const disabled = slot => ({...slot,state:"DISABLED",blockingMeeting:null});
const booked = slot => ({...slot,state:"BLOCKED_BY_MEETING",blockingMeeting:myMeeting});
const talk = (id,title) => ({__typename:"Core_Planning",id,title});

test("a card shows every named conflict, skips disabled times, and prefers yellow over red", async t => {
  const { page } = await scenario(t, {cards:true, slots:[slots[0], slots[3]],
    own:()=>[disabled(slots[0]),booked(slots[1]),booked(slots[2]),available(slots[3])], guestBusy:"slot-2",
    reply:id=>({data:{conflictParticipants:id==="slot-3" ? [
      {participantId:"self",conflicts:[talk("a","AI panel"),talk("b","Reception")]},
      {participantId:"guest",conflicts:[talk("a","Other attendee's private session")]}
    ] : [{participantId:"self",conflicts:[talk("c","Lunch")]}]}})
  });
  const card = page.locator("article").first();
  await card.locator('summary[data-kind="session"]').click();
  const list = card.getByRole("list");
  assert.equal(await list.getByRole("listitem").count(),2);
  const yellow = list.locator('[data-kind="session"]');
  assert.doesNotMatch(await yellow.innerText(),/AI panel|Reception/);
  assert.match(await yellow.innerText(),/Their session · title private/);
  assert.doesNotMatch(await card.innerText(),/Other attendee's private session/);
  const red = list.locator('[data-kind="meeting"]');
  assert.match(await red.innerText(),/Your one-to-one with Alex Lee/);
  assert.doesNotMatch(await red.innerText(),/Lunch/);
  assert.equal(await page.getByRole("dialog").count(),0);
  assert.ok(page.url().endsWith("/people/cards"));
});

test("red identifies a verified one-to-one even when Swapcard omits the slot from booking", async t => {
  const { page } = await scenario(t, {cards:true, empty:true, own:()=>[booked(slots[0])],
    reply:()=>({data:{conflictParticipants:[]}})});
  await page.locator("article").first().locator('summary[data-kind="meeting"]').filter({hasText:"Alex Lee"}).waitFor();
});

test("an unavailable directory filter keeps a named meeting neutral", async t => {
  const { page } = await scenario(t, {cards:true, empty:true, own:()=>[booked(slots[0])], noFilter:true});
  const card = page.locator("article").first();
  await card.locator('summary[data-kind="unverified"]').filter({hasText:/Their availability is unknown.*Alex Lee/}).waitFor();
  assert.equal(await card.locator('[data-kind="meeting"]').count(),0);
});

test("a later clear option takes priority, and a new manual availability block stops draft selection", async t => {
  let block = false;
  const { page, panel } = await scenario(t,{cards:true,slots:slots.slice(0,2),
    own:()=>[disabled(slots[0]),block ? disabled(slots[1]) : available(slots[1])],
    reply:()=>({data:{conflictParticipants:[]}})});
  const pick = page.locator("article").first().getByRole("button",{name:/Next free.*2:00\s*AM/});
  await pick.waitFor();
  block = true;
  await pick.click();
  await panel.getByText(/could not confirm the selected time/).waitFor();
  assert.equal(await page.locator("#selection").textContent(),"No time selected");
});

test("a card selects its own recipient and first clear slot without leaving the list", async t => {
  const { page, people, errors } = await scenario(t, { cards: true, reply: (id, ids) => ({
    data: { conflictParticipants: ids.includes("next") && id === "slot-0" ? [row("next", true)] : [] }
  }) });
  const next = page.getByRole("article").filter({ has: page.getByRole("link", { name:"next", exact:true }) });
  const pick = next.getByRole("button", { name: /Next free.*2:00\s*AM/ });
  await pick.waitFor();
  await page.getByRole("button", { name:"Meetings unavailable" }).waitFor();
  assert.deepEqual([...people].sort(), ["guest","next","unavailable"]);
  await pick.click();
  await page.getByText("slot-1", { exact:true }).waitFor();
  assert.equal(await page.locator("#recipient").textContent(), "next");
  assert.ok(page.url().endsWith("/people/cards"));
  assert.equal(await page.evaluate(() => Boolean(window.sent)), false);
  await page.getByRole("button", {name:"Close"}).click();
  await page.getByRole("link", {name:"distant", exact:true}).scrollIntoViewIfNeeded();
  await page.getByRole("article").last().getByRole("button", { name:/Next free/ }).waitFor();
  assert.ok(people.includes("distant"));
  await page.getByRole("link", {name:"distant", exact:true}).getByText("distant", {exact:true}).click();
  assert.ok(page.url().endsWith("/person/distant"));
  assert.deepEqual(errors, []);
});

test("a card leaves the draft time empty if the guest gains a session conflict", async t => {
  const { page, panel } = await scenario(t, { cards:true, reply:(id, ids, op) => ({
    data:{ conflictParticipants: op === "ParticipantAgendaConflictsQuery" ? [row(ids[1], true)] : [] }
  }) });
  await page.getByRole("article").first().getByRole("button", {name:/Next free/}).press("Enter");
  await panel.getByText(/no longer verified/).waitFor();
  assert.equal(await page.locator("#selection").textContent(), "No time selected");
  assert.equal(await page.locator("#recipient").textContent(), "guest");
});

test("a card and its draft accept your session while respecting your one-to-one and unavailable times", async t => {
  const {page} = await scenario(t, {cards:true, slots:slots.slice(0,3),
    own:()=>[booked(slots[0]), disabled(slots[1]), available(slots[2])],
    reply:()=>({data:{conflictParticipants:[row("self", true)]}})
  });
  const pick = page.locator("article").first().getByRole("button", {name:/Next free.*3:00\s*AM/});
  await pick.click();
  await page.getByText("slot-2",{exact:true}).waitFor();
  assert.equal(await page.locator("#recipient").textContent(),"guest");
  assert.equal(await page.evaluate(()=>Boolean(window.sent)),false);
});

test("a profile can select an offered group slot while an unidentified booking still blocks", async t => {
  const group = {...myMeeting, participants:[...myMeeting.participants,{id:"p3",person:{id:"third"}}]};
  const {page,profile} = await scenario(t, {profile:true, slots:slots.slice(0,2),
    own:()=>[{...booked(slots[0]),blockingMeeting:null},{...booked(slots[1]),blockingMeeting:group}],
    reply:()=>({data:{conflictParticipants:[row("self",true)]}})
  });
  await profile.getByRole("button",{name:/2:00\s*AM/}).click();
  await page.getByText("slot-1",{exact:true}).waitFor();
});

test("the profile finds the first future clear slot across pages and opens the matching draft", async t => {
  const past = { id: "old", starts: "2026-12-10T16:00:00Z", ends: "2026-12-10T16:30:00Z" };
  const { profile, page, checks } = await scenario(t, {
    profile: true, slots: [slots[4], past, slots[3], slots[2], slots[0], slots[1]],
    reply: (id, ids) => ({ data: { conflictParticipants: id === "slot-0" ? [row(ids[1], true)] : [] } })
  });
  const pick = profile.getByRole("button", { name: /2:00\s*AM/ });
  await pick.waitFor();
  assert.equal(await page.getByRole("dialog").count(), 0);
  assert.deepEqual(checks.map(c => c.slotId), ["slot-0", "slot-1"]);
  assert.ok(checks.every(c => c.participantIds.join(",") === "self,guest"));
  await pick.press("Enter");
  await page.getByText("slot-1", { exact: true }).waitFor();
  assert.equal(await page.getByRole("textbox").inputValue(), "My unsent draft");
  assert.equal(await page.evaluate(() => Boolean(window.sent)), false);
});

test("the profile does not preselect a slot if a fresh draft check finds a conflict", async t => {
  const { profile, page, panel } = await scenario(t, { profile: true, reply: (id, ids, name) => ({
    data: { conflictParticipants: name === "ParticipantAgendaConflictsQuery" ? [row(ids[1], true)] : [] }
  }) });
  await profile.getByRole("button", { name: /1:00\s*AM/ }).click();
  await panel.getByText(/no longer verified/).waitFor();
  assert.equal(await page.locator("#selection").textContent(), "No time selected");
});

test("an unchecked earlier time cannot produce a misleading next time", async t => {
  const { profile, page, checks } = await scenario(t, { profile: true, reply: () => ({ errors: [{ message: "Offline" }] }) });
  await profile.getByRole("button", { name: "Retry" }).waitFor();
  assert.equal(checks.length, 1);
  assert.equal(await page.getByRole("dialog").count(), 0);
});

test("moving between profiles discards stale results and ordinary Meet keeps the time empty", async t => {
  let release;
  const hold = new Promise(resolve => { release = resolve; });
  t.after(release);
  const { profile, page, checks, panel } = await scenario(t, { profile: true, hold });
  await profile.getByRole("status").waitFor();
  await page.getByRole("button", { name: "Change attendee" }).click();
  await profile.getByRole("button", { name: /1:00\s*AM/ }).waitFor();
  release();
  assert.ok(checks.some(c => c.participantIds.includes("next")));
  await page.getByRole("button", { name: "Meet", exact: true }).click();
  await panel.getByText("4 without a conflict · 1 with a conflict.").waitFor();
  assert.equal(await page.locator("#selection").textContent(), "No time selected");
});

test("opens on Meet, checks both attendees across pages, labels native tiles and preserves the draft", async t => {
  const { page, panel, checks, pages, errors } = await scenario(t);
  await panel.getByText("4 without a conflict · 1 with a conflict.").waitFor();
  assert.equal(await panel.getByRole("listitem").count(), 4);
  assert.equal(await page.locator('[data-swapcard-slot-status="clear"]').count(), 3);
  assert.equal(await page.locator('[data-swapcard-slot-status="conflict"]').count(), 1);
  assert.deepEqual(pages, [null, "three"]);
  assert.equal(checks.length, 5);
  assert.ok(checks.every(c => c.participantIds.join(",") === "self,guest"));
  assert.equal(await page.locator("#selection").textContent(), "No time selected");
  assert.equal(await page.getByRole("textbox").inputValue(), "My unsent draft");
  assert.equal(await page.evaluate(() => Boolean(window.sent)), false);
  await page.locator(".time-slot__Wrapper").first().click();
  await page.getByText("slot-0", { exact: true }).waitFor();
  await panel.getByRole("button", { name: "Recheck" }).click();
  await panel.getByText("4 without a conflict · 1 with a conflict.").waitFor();
  assert.equal(await page.locator("#selection").textContent(), "slot-0");
  assert.deepEqual(errors, []);
});

test("marks partial replies, missing attendees and failed reads as unverified", async t => {
  const replies = [
    { data: { conflictParticipants: [row("self", false), row("guest", false)] } },
    { data: { conflictParticipants: [row("self", false)] } },
    { data: { conflictParticipants: [] }, errors: [{ message: "Incomplete" }] },
    { data: { conflictParticipants: [null] } }
  ];
  const { panel, checks } = await scenario(t, { reply: id => replies[Number(id.at(-1))] });
  await panel.getByText("1 without a conflict · 0 with a conflict · 4 unverified.").waitFor();
  assert.equal(await panel.getByRole("listitem").count(), 1);
  assert.equal(checks.length, 4);
});

test("changing participants or closing Meet drops in-flight results", async t => {
  let release;
  const hold = new Promise(resolve => { release = resolve; });
  t.after(release);
  const { page, panel, checks } = await scenario(t, { hold, reply: (_, ids) => ({
    data: { conflictParticipants: ids.includes("next") ? [] : [row("self", true)] }
  }) });
  await panel.getByRole("heading").waitFor();
  await page.waitForRequest(req => req.postData()?.includes("slot-0"), { timeout: 1200 }).catch(() => {});
  await page.getByRole("button", { name: "Change attendee" }).click();
  await panel.getByText("5 without a conflict · 0 with a conflict.").waitFor();
  release();
  assert.ok(checks.some(c => c.participantIds.includes("next")));
  assert.equal(checks.filter(c => c.participantIds.includes("guest")).length, 1);
  assert.equal(await panel.getByRole("listitem").count(), 5);
  await page.getByRole("button", { name: "Close" }).click();
  await panel.waitFor({ state: "detached" });
  assert.equal(await page.locator("[data-swapcard-slot-status]").count(), 0);
});

test("shows an empty schedule and issues zero conflict checks", async t => {
  const { panel, checks } = await scenario(t, { empty: true });
  await panel.getByText("Swapcard has no available meeting times for these attendees.").waitFor();
  assert.equal(checks.length, 0);
});

test("selects a clear time outside the suggestions, preserves the draft, and follows native selection", async t => {
  const { page, panel } = await scenario(t);
  await panel.getByText("4 without a conflict · 1 with a conflict.").waitFor();
  const options = panel.getByRole("list").getByRole("button");
  assert.equal(await options.count(), 4);
  // Slot 4 is on the second page and is absent from the form's four suggestions.
  const extra = options.last();
  await extra.focus();
  await extra.press("Enter");
  await page.getByText("slot-4", { exact: true }).waitFor();
  await panel.getByRole("button", { pressed: true }).waitFor();
  assert.equal(await extra.getAttribute("aria-pressed"), "true");
  await page.getByRole("button", { name: "Choose Lobby" }).click();
  await extra.click();
  assert.ok(await page.getByRole("button", { name: "Lobby", exact: true }).isVisible());
  await page.locator(".time-slot__Wrapper").first().click();
  await page.getByText("slot-0", { exact: true }).waitFor();
  await options.first().and(panel.getByRole("button", { pressed: true })).waitFor();
  assert.equal(await extra.getAttribute("aria-pressed"), "false");
  await extra.click();
  await page.getByText("slot-4", { exact: true }).waitFor();
  assert.equal(await page.getByRole("textbox").inputValue(), "My unsent draft");
  assert.equal(await page.evaluate(() => Boolean(window.sent)), false);
});

test("discloses partial coverage when only the native suggestions are available", async t => {
  const { panel, checks } = await scenario(t, { pageError: true });
  await panel.getByText(/3 without a conflict.*could not load the full list/).waitFor();
  assert.equal(checks.length, 4);
});

test("reports zero clear times when all slots conflict", async t => {
  const { panel } = await scenario(t, { reply: () => ({ data: { conflictParticipants: [row("guest", true)] } }) });
  await panel.getByText("0 without a conflict · 5 with a conflict.").waitFor();
  assert.equal(await panel.getByRole("listitem").count(), 0);
});

test("shows Swapcard’s selected time zone and updates existing results without a second scan", async t => {
  const { page, panel, checks } = await scenario(t);
  await panel.getByText("4 without a conflict · 1 with a conflict.").waitFor();
  await panel.getByText("Times in America/Los_Angeles").waitFor();
  assert.match(await panel.getByRole("listitem").first().textContent(), /1:00\s*AM/i);
  await page.getByRole("button", { name: "Change time zone" }).click();
  await panel.getByText("Times in America/Chicago").waitFor();
  assert.match(await panel.getByRole("listitem").first().textContent(), /3:00\s*AM/i);
  assert.equal(checks.length, 5);
});

test("closing during a pending check stops the scan", async t => {
  let release;
  const hold = new Promise(resolve => { release = resolve; });
  t.after(release);
  const { page, panel, checks } = await scenario(t, { hold });
  await panel.getByText("Checking 5 meeting times…").waitFor();
  await page.getByRole("button", { name: "Close" }).click();
  await panel.waitFor({ state: "detached" });
  release();
  await new Promise(resolve => setTimeout(resolve, 350));
  assert.equal(checks.length, 1);
  assert.equal(await page.locator("[data-swapcard-slot-status]").count(), 0);
});
