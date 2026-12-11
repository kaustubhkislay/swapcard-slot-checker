import slotsQuery from "./slots.graphql";
import profileConflicts from "./profile-conflicts.graphql";
import cardPerson from "./card-person.graphql";

export const formSelector = '[class*="creation-form__Steps"], [class~="sc-ed6264ee-1"]';
export const tileSelector = '[class*="time-slot__Wrapper"], [class~="sc-4b7c46ce-0"]';

function attachedFiber(node) {
  const key = Object.keys(node).find(name => name.startsWith("__reactFiber$"));
  return key ? node[key] : null;
}

// The DOM pointer survives React commits. Follow the committed branch back
// down to the form, including parents which reused a subtree during a render.
function currentFiber(node) {
  const path = [];
  let root = attachedFiber(node);
  if (!root) return null;
  while (root.return) {
    path.push(root);
    root = root.return;
  }
  let current = root.stateNode?.current;
  while (current && path.length) {
    const target = path.pop();
    current = current.child;
    while (current && current !== target && current !== target.alternate) current = current.sibling;
  }
  return current;
}

function queryHook(fiber, name) {
  for (let hook = fiber.memoizedState; hook; hook = hook.next) {
    const state = hook.memoizedState;
    const op = state?.query?.definitions?.find(def => def.kind === "OperationDefinition");
    if (op?.operation === "query" && op.name?.value === name && state.observable && state.client?.query) {
      return state;
    }
  }
  return null;
}

const validId = value => typeof value === "string" && value.length > 0;

function eventAccess(host, slug) {
  let event, client;
  for (let fiber = host; fiber; fiber = fiber.return) {
    if (fiber.type?.$$typeof !== Symbol.for("react.provider")) continue;
    const value = fiber.memoizedProps?.value;
    if (value?.slug === slug && validId(value.eventPerson?.id)) event ??= value;
    if (typeof value?.client?.query === "function") client ??= value.client;
  }
  if (event && client) return { event, client, timeZone: displayTimeZone(host) };
}

export function attendeeContext(access, personId) {
  const ids = [access.event.eventPerson.id, personId];
  return {
    ...access, key: JSON.stringify([access.event.id, ...ids]), participantIds: ids,
    listVariables: { eventId: access.event.id, peopleIds: [personId], exhibitorIds: [] }, conflictQuery: profileConflicts
  };
}

export function listAccess(slug) {
  const controls = document.querySelectorAll('button[class*="content__Button"], button[class~="sc-ccd576dd-7"], [class*="content__MeetingActionsCardBox"] button, [class~="sc-ccd576dd-0"] button');
  for (const button of controls) {
    const host = currentFiber(button);
    for (let fiber = host; fiber; fiber = fiber.return) {
      const props = fiber.memoizedProps;
      if (!props?.canSendMeetingRequests || typeof props.onBookMeeting !== "function") continue;
      const access = eventAccess(host, slug);
      if (access) return { ...access, openMeeting: props.onBookMeeting };
    }
  }
}

export async function cardParticipant(ctx, signal) {
  const personId = ctx.listVariables.peopleIds[0];
  const { person } = await read(ctx, cardPerson, { eventId: ctx.listVariables.eventId, personId }, signal);
  if (!person || person.id !== personId || person.__typename !== "Core_EventPerson") throw Error("Unknown participant");
  if (!person.userInfo?.isUser || person.userInfo.isSelf || person.userInfo.hasReceivedRequest ||
      !person.withEvent?.canMeet || person.withEvent.meetingInvitationsCount >= 5) return null;
  return person;
}

// The list's Book a meeting action opens an empty participant picker. Use the
// same draft setters as that picker, only for the matching event and viewer.
export function fillEmptyDraft(form, intent) {
  const host = currentFiber(form);
  const access = eventAccess(host, intent.slug);
  if (!access || attendeeContext(access, intent.person.id).key !== intent.key) return false;
  for (let fiber = host; fiber; fiber = fiber.return) {
    const draft = fiber.memoizedProps?.value;
    if (fiber.type?.$$typeof !== Symbol.for("react.provider") || draft?.step !== "PARTICIPANTS" ||
        draft.participants?.length !== 0 || draft.slot || typeof draft.setParticipants !== "function" ||
        typeof draft.resetStep !== "function") continue;
    draft.setParticipants([intent.person]);
    draft.resetStep();
    return true;
  }
  return false;
}

export function profileContext() {
  const route = location.pathname.match(/^\/event\/([^/]+)\/person\/([^/]+)\/?$/);
  if (!route) return null;
  const personId = decodeURIComponent(route[2]);
  const selector = 'button[class*="actions__ActionButton"], button[class~="sc-f1a257ee-1"]';
  for (const button of document.querySelectorAll(selector)) {
    // Swapcard labels the secondary Connect button explicitly.
    if (button.disabled || !button.getClientRects().length ||
        (button.hasAttribute("aria-label") && button.textContent.trim().toLowerCase() !== "meet")) continue;
    const host = currentFiber(button);
    let actions;
    for (let fiber = host; fiber; fiber = fiber.return) {
      const props = fiber.memoizedProps;
      if (props?.personId === personId && props.canMeet === true && !props.userStatus?.isSelf) actions = props;
    }
    const access = eventAccess(host, decodeURIComponent(route[1]));
    if (!actions || !access || access.event.id !== actions.eventId || access.event.eventPerson.id === personId) continue;
    return { ...attendeeContext(access, personId), button };
  }
  return null;
}

// Swapcard's date formatter reads the nearest provider with a { timezone } value.
// This follows the attendee's event/device preference in the open dialog.
function displayTimeZone(host) {
  for (let fiber = host.return; fiber; fiber = fiber.return) {
    const value = fiber.memoizedProps?.value;
    if (fiber.type?.$$typeof === Symbol.for("react.provider") &&
        typeof value?.timezone === "string" && Object.keys(value).length === 1) return value.timezone;
  }
}

// Swapcard's suggested time buttons call this provider's setSlot action.
// It updates the draft time and clears any location tied to the old slot.
function draftSlotSetter(host, guestId) {
  for (let fiber = host.return; fiber; fiber = fiber.return) {
    const value = fiber.memoizedProps?.value;
    if (fiber.type?.$$typeof === Symbol.for("react.provider") &&
        value?.peopleIds?.length === 1 && value.peopleIds[0] === guestId &&
        value.exhibitorIds?.length === 0 && typeof value.setSlot === "function" &&
        typeof value.setLocation === "function") return value.setSlot;
  }
}

export function meetingContext(form) {
  const host = currentFiber(form);
  if (!host) return null;
  // The availability query belongs to the meeting form. The conflict query
  // belongs to its child, even before the user has selected a slot.
  let list;
  for (let ancestor = host.return; ancestor && !list; ancestor = ancestor.return) {
    list = queryHook(ancestor, "MeetSlotsAvailableQuery");
  }
  if (!list) return null;
  const variables = list.observable.variables;
  const guests = variables?.peopleIds;
  if (!validId(variables?.eventId) || guests?.length !== 1 || !validId(guests[0]) || variables.exhibitorIds?.length) return null;

  for (let child = host.child; child; child = child.sibling) {
    const participants = child.memoizedProps?.participants;
    if (participants?.length !== 1 || participants[0]?.id !== guests[0]) continue;
    const check = queryHook(child, "ParticipantAgendaConflictsQuery");
    const ids = check?.observable.variables?.input?.participantIds;
    if (check?.client !== list.client || !Array.isArray(ids) || ids.length !== 2 ||
        !ids.every(validId) || ids[0] === ids[1] || !ids.includes(guests[0])) continue;
    return {
      key: JSON.stringify([variables.eventId, ...ids]),
      selectedId: child.memoizedProps.slot?.id,
      setSlot: draftSlotSetter(host, guests[0]),
      timeZone: displayTimeZone(host),
      client: list.client,
      listVariables: { eventId: variables.eventId, peopleIds: [...guests], exhibitorIds: [] },
      participantIds: [...ids],
      conflictQuery: check.query,
      nativeListQuery: list.query
    };
  }
  return null;
}

export function tileId(element) {
  // React remounts the keyed slot component if the slot ID changes.
  for (let fiber = attachedFiber(element); fiber; fiber = fiber.return) {
    if (validId(fiber.key) && fiber.memoizedProps?.time && fiber.memoizedProps.endTime) return fiber.key;
  }
  return null;
}

export async function read(ctx, query, variables, signal) {
  signal.throwIfAborted();
  const timeout = AbortSignal.timeout(12000);
  const request = AbortSignal.any([signal, timeout]);
  let onAbort;
  try {
    // Some Apollo links ignore fetchOptions.signal. Bound the wait either way.
    const cancelled = new Promise((_, reject) => {
      onAbort = () => reject(request.reason);
      request.addEventListener("abort", onAbort, { once: true });
    });
    const reply = await Promise.race([cancelled, ctx.client.query({
      query, variables, fetchPolicy: "no-cache", errorPolicy: "none",
      context: { queryDeduplication: false, fetchOptions: { signal: request } }
    })]);
    if (!reply?.data || reply.errors?.length || reply.error) throw Error("Incomplete response");
    return reply.data;
  } finally {
    request.removeEventListener("abort", onAbort);
  }
}

export const validSlot = slot => validId(slot?.id) && Number.isFinite(Date.parse(slot.starts)) &&
  Date.parse(slot.ends) > Date.parse(slot.starts);

export async function suggestedSlots(ctx, signal) {
  const data = await read(ctx, ctx.nativeListQuery, ctx.listVariables, signal);
  return data.event?.availableMeetingSlots?.nodes?.filter(validSlot) ?? [];
}

async function slotPage(ctx, after, signal) {
  const data = await read(ctx, slotsQuery, { ...ctx.listVariables, after }, signal);
  const page = data.event?.availableMeetingSlots;
  if (!Array.isArray(page?.nodes) || !page.nodes.every(validSlot) ||
      typeof page.pageInfo?.hasNextPage !== "boolean") throw Error("Incomplete slot list");
  const next = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  if (page.pageInfo.hasNextPage && (!validId(next) || !page.nodes.length)) throw Error("Incomplete page");
  return { slots: page.nodes, next };
}

// Fetch every page before ordering slots. The event's pagination need not
// match the order in which the attendee sees times on the profile.
export async function availableSlots(ctx, signal) {
  const slots = new Map();
  let partial = false;
  try {
    let after = null;
    const cursors = new Set();
    do {
      const page = await slotPage(ctx, after, signal);
      for (const slot of page.slots) slots.set(slot.id, slot);
      after = page.next;
      if (after && cursors.has(after)) throw Error("Repeated page");
      cursors.add(after);
    } while (after);
  } catch (error) {
    if (signal.aborted || !ctx.nativeListQuery) throw error;
    partial = true;
    const suggestions = await suggestedSlots(ctx, signal).catch(() => []);
    for (const slot of suggestions) slots.set(slot.id, slot);
  }
  return { slots: [...slots.values()].sort((a, b) => Date.parse(a.starts) - Date.parse(b.starts)), partial };
}

export async function agendaConflicts(ctx, slot, signal) {
  const data = await read(ctx, ctx.conflictQuery, {
    input: { slotId: slot.id, participantIds: ctx.participantIds }
  }, signal);
  const rows = data.conflictParticipants;
  if (!Array.isArray(rows) || !rows.every(row => row && ctx.participantIds.includes(row.participantId) &&
      Array.isArray(row.conflicts) && row.conflicts.every(item => typeof item?.__typename === "string"))) {
    throw Error("Incomplete conflict check");
  }
  // Swapcard can return only the participants with conflicts. An empty list
  // in a successful response is the same no-warning result its form uses.
  if (rows.length && !rows.some(row => row.conflicts.length) && !ctx.participantIds.every(id => rows.some(row => row.participantId === id))) {
    throw Error("Missing participant");
  }
  return rows.flatMap(row => row.conflicts.map(item => ({ owner: row.participantId, item })));
}
