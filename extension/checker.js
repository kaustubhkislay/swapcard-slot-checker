(() => {
  // src/slots.graphql
  var slots_default = { kind: "Document", definitions: [{ kind: "OperationDefinition", operation: "query", name: { kind: "Name", value: "SlotCheckerAvailableTimes" }, variableDefinitions: [{ kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "eventId" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "peopleIds" } }, type: { kind: "ListType", type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "exhibitorIds" } }, type: { kind: "ListType", type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "after" } }, type: { kind: "NamedType", name: { kind: "Name", value: "String" } }, directives: [] }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", alias: { kind: "Name", value: "event" }, name: { kind: "Name", value: "Core_event" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "_id" }, value: { kind: "Variable", name: { kind: "Name", value: "eventId" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "availableMeetingSlots" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "peopleIds" }, value: { kind: "Variable", name: { kind: "Name", value: "peopleIds" } } }, { kind: "Argument", name: { kind: "Name", value: "exhibitorIds" }, value: { kind: "Variable", name: { kind: "Name", value: "exhibitorIds" } } }, { kind: "Argument", name: { kind: "Name", value: "cursor" }, value: { kind: "ObjectValue", fields: [{ kind: "ObjectField", name: { kind: "Name", value: "first" }, value: { kind: "IntValue", value: "40" } }, { kind: "ObjectField", name: { kind: "Name", value: "after" }, value: { kind: "Variable", name: { kind: "Name", value: "after" } } }] } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "nodes" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "starts" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "ends" }, arguments: [], directives: [] }] } }, { kind: "Field", name: { kind: "Name", value: "pageInfo" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "hasNextPage" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "endCursor" }, arguments: [], directives: [] }] } }] } }] } }] } }] };

  // src/profile-conflicts.graphql
  var profile_conflicts_default = { kind: "Document", definitions: [{ kind: "OperationDefinition", operation: "query", name: { kind: "Name", value: "SlotCheckerProfileConflicts" }, variableDefinitions: [{ kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "input" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "Core_ParticipantAgendaConflictsInput" } } }, directives: [] }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", alias: { kind: "Name", value: "conflictParticipants" }, name: { kind: "Name", value: "Core_participantAgendaConflicts" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "input" }, value: { kind: "Variable", name: { kind: "Name", value: "input" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "participantId" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "conflicts" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "__typename" }, arguments: [], directives: [] }] } }] } }] } }] };

  // src/card-person.graphql
  var card_person_default = { kind: "Document", definitions: [{ kind: "OperationDefinition", operation: "query", name: { kind: "Name", value: "SlotCheckerCardPerson" }, variableDefinitions: [{ kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "eventId" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "personId" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } }, directives: [] }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", alias: { kind: "Name", value: "person" }, name: { kind: "Name", value: "Core_eventPersonDetails" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "id" }, value: { kind: "Variable", name: { kind: "Name", value: "personId" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "__typename" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "firstName" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "lastName" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "photoUrl" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "userId" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "userInfo" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "isUser" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "isSelf" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "hasReceivedRequest" }, arguments: [], directives: [] }] } }, { kind: "Field", name: { kind: "Name", value: "withEvent" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "eventId" }, value: { kind: "Variable", name: { kind: "Name", value: "eventId" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "canMeet" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "meetingInvitationsCount" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "isIndividualMeeting" }, value: { kind: "BooleanValue", value: true } }], directives: [] }] } }] } }] } }] };

  // src/swapcard.js
  var formSelector = '[class*="creation-form__Steps"], [class~="sc-ed6264ee-1"]';
  var tileSelector = '[class*="time-slot__Wrapper"], [class~="sc-4b7c46ce-0"]';
  function attachedFiber(node) {
    const key = Object.keys(node).find((name) => name.startsWith("__reactFiber$"));
    return key ? node[key] : null;
  }
  function currentFiber(node) {
    const path2 = [];
    let root = attachedFiber(node);
    if (!root) return null;
    while (root.return) {
      path2.push(root);
      root = root.return;
    }
    let current = root.stateNode?.current;
    while (current && path2.length) {
      const target = path2.pop();
      current = current.child;
      while (current && current !== target && current !== target.alternate) current = current.sibling;
    }
    return current;
  }
  function queryHook(fiber, name) {
    for (let hook = fiber.memoizedState; hook; hook = hook.next) {
      const state = hook.memoizedState;
      const op = state?.query?.definitions?.find((def) => def.kind === "OperationDefinition");
      if (op?.operation === "query" && op.name?.value === name && state.observable && state.client?.query) {
        return state;
      }
    }
    return null;
  }
  var validId = (value) => typeof value === "string" && value.length > 0;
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
  function attendeeContext(access2, personId2) {
    const ids = [access2.event.eventPerson.id, personId2];
    return {
      ...access2,
      key: JSON.stringify([access2.event.id, ...ids]),
      participantIds: ids,
      listVariables: { eventId: access2.event.id, peopleIds: [personId2], exhibitorIds: [] },
      conflictQuery: profile_conflicts_default
    };
  }
  function listAccess(slug) {
    const controls = document.querySelectorAll('button[class*="content__Button"], button[class~="sc-ccd576dd-7"], [class*="content__MeetingActionsCardBox"] button, [class~="sc-ccd576dd-0"] button');
    for (const button of controls) {
      const host = currentFiber(button);
      for (let fiber = host; fiber; fiber = fiber.return) {
        const props = fiber.memoizedProps;
        if (!props?.canSendMeetingRequests || typeof props.onBookMeeting !== "function") continue;
        const access2 = eventAccess(host, slug);
        if (access2) return { ...access2, openMeeting: props.onBookMeeting };
      }
    }
  }
  async function cardParticipant(ctx, signal) {
    const personId2 = ctx.listVariables.peopleIds[0];
    const { person } = await read(ctx, card_person_default, { eventId: ctx.listVariables.eventId, personId: personId2 }, signal);
    if (!person || person.id !== personId2 || person.__typename !== "Core_EventPerson") throw Error("Unknown participant");
    if (!person.userInfo?.isUser || person.userInfo.isSelf || person.userInfo.hasReceivedRequest || !person.withEvent?.canMeet || person.withEvent.meetingInvitationsCount >= 5) return null;
    return person;
  }
  function fillEmptyDraft(form, intent) {
    const host = currentFiber(form);
    const access2 = eventAccess(host, intent.slug);
    if (!access2 || attendeeContext(access2, intent.person.id).key !== intent.key) return false;
    for (let fiber = host; fiber; fiber = fiber.return) {
      const draft = fiber.memoizedProps?.value;
      if (fiber.type?.$$typeof !== Symbol.for("react.provider") || draft?.step !== "PARTICIPANTS" || draft.participants?.length !== 0 || draft.slot || typeof draft.setParticipants !== "function" || typeof draft.resetStep !== "function") continue;
      draft.setParticipants([intent.person]);
      draft.resetStep();
      return true;
    }
    return false;
  }
  function profileContext() {
    const route = location.pathname.match(/^\/event\/([^/]+)\/person\/([^/]+)\/?$/);
    if (!route) return null;
    const personId2 = decodeURIComponent(route[2]);
    const selector = 'button[class*="actions__ActionButton"], button[class~="sc-f1a257ee-1"]';
    for (const button of document.querySelectorAll(selector)) {
      if (button.disabled || !button.getClientRects().length || button.hasAttribute("aria-label") && button.textContent.trim().toLowerCase() !== "meet") continue;
      const host = currentFiber(button);
      let actions;
      for (let fiber = host; fiber; fiber = fiber.return) {
        const props = fiber.memoizedProps;
        if (props?.personId === personId2 && props.canMeet === true && !props.userStatus?.isSelf) actions = props;
      }
      const access2 = eventAccess(host, decodeURIComponent(route[1]));
      if (!actions || !access2 || access2.event.id !== actions.eventId || access2.event.eventPerson.id === personId2) continue;
      return { ...attendeeContext(access2, personId2), button };
    }
    return null;
  }
  function displayTimeZone(host) {
    for (let fiber = host.return; fiber; fiber = fiber.return) {
      const value = fiber.memoizedProps?.value;
      if (fiber.type?.$$typeof === Symbol.for("react.provider") && typeof value?.timezone === "string" && Object.keys(value).length === 1) return value.timezone;
    }
  }
  function draftSlotSetter(host, guestId) {
    for (let fiber = host.return; fiber; fiber = fiber.return) {
      const value = fiber.memoizedProps?.value;
      if (fiber.type?.$$typeof === Symbol.for("react.provider") && value?.peopleIds?.length === 1 && value.peopleIds[0] === guestId && value.exhibitorIds?.length === 0 && typeof value.setSlot === "function" && typeof value.setLocation === "function") return value.setSlot;
    }
  }
  function meetingContext(form) {
    const host = currentFiber(form);
    if (!host) return null;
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
      const check2 = queryHook(child, "ParticipantAgendaConflictsQuery");
      const ids = check2?.observable.variables?.input?.participantIds;
      if (check2?.client !== list.client || !Array.isArray(ids) || ids.length !== 2 || !ids.every(validId) || ids[0] === ids[1] || !ids.includes(guests[0])) continue;
      return {
        key: JSON.stringify([variables.eventId, ...ids]),
        selectedId: child.memoizedProps.slot?.id,
        setSlot: draftSlotSetter(host, guests[0]),
        timeZone: displayTimeZone(host),
        client: list.client,
        listVariables: { eventId: variables.eventId, peopleIds: [...guests], exhibitorIds: [] },
        participantIds: [...ids],
        conflictQuery: check2.query,
        nativeListQuery: list.query
      };
    }
    return null;
  }
  function tileId(element) {
    for (let fiber = attachedFiber(element); fiber; fiber = fiber.return) {
      if (validId(fiber.key) && fiber.memoizedProps?.time && fiber.memoizedProps.endTime) return fiber.key;
    }
    return null;
  }
  async function read(ctx, query, variables, signal) {
    signal.throwIfAborted();
    const timeout = AbortSignal.timeout(12e3);
    const request = AbortSignal.any([signal, timeout]);
    let onAbort;
    try {
      const cancelled = new Promise((_, reject) => {
        onAbort = () => reject(request.reason);
        request.addEventListener("abort", onAbort, { once: true });
      });
      const reply = await Promise.race([cancelled, ctx.client.query({
        query,
        variables,
        fetchPolicy: "no-cache",
        errorPolicy: "none",
        context: { queryDeduplication: false, fetchOptions: { signal: request } }
      })]);
      if (!reply?.data || reply.errors?.length || reply.error) throw Error("Incomplete response");
      return reply.data;
    } finally {
      request.removeEventListener("abort", onAbort);
    }
  }
  var validSlot = (slot) => validId(slot?.id) && Number.isFinite(Date.parse(slot.starts)) && Date.parse(slot.ends) > Date.parse(slot.starts);
  async function suggestedSlots(ctx, signal) {
    const data = await read(ctx, ctx.nativeListQuery, ctx.listVariables, signal);
    return data.event?.availableMeetingSlots?.nodes?.filter(validSlot) ?? [];
  }
  async function slotPage(ctx, after, signal) {
    const data = await read(ctx, slots_default, { ...ctx.listVariables, after }, signal);
    const page = data.event?.availableMeetingSlots;
    if (!Array.isArray(page?.nodes) || !page.nodes.every(validSlot) || typeof page.pageInfo?.hasNextPage !== "boolean") throw Error("Incomplete slot list");
    const next = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
    if (page.pageInfo.hasNextPage && (!validId(next) || !page.nodes.length)) throw Error("Incomplete page");
    return { slots: page.nodes, next };
  }
  async function availableSlots(ctx, signal) {
    const slots = /* @__PURE__ */ new Map();
    let partial = false;
    try {
      let after = null;
      const cursors = /* @__PURE__ */ new Set();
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
  async function agendaConflicts(ctx, slot, signal) {
    const data = await read(ctx, ctx.conflictQuery, {
      input: { slotId: slot.id, participantIds: ctx.participantIds }
    }, signal);
    const rows = data.conflictParticipants;
    if (!Array.isArray(rows) || !rows.every((row) => row && ctx.participantIds.includes(row.participantId) && Array.isArray(row.conflicts) && row.conflicts.every((item) => typeof item?.__typename === "string"))) {
      throw Error("Incomplete conflict check");
    }
    if (rows.length && !rows.some((row) => row.conflicts.length) && !ctx.participantIds.every((id) => rows.some((row) => row.participantId === id))) {
      throw Error("Missing participant");
    }
    return rows.flatMap((row) => row.conflicts.map((item) => ({ owner: row.participantId, item })));
  }

  // src/my-availability.graphql
  var my_availability_default = { kind: "Document", definitions: [{ kind: "OperationDefinition", operation: "query", name: { kind: "Name", value: "SlotCheckerMyAvailability" }, variableDefinitions: [{ kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "eventId" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "dateRange" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "Core_DateRangeInput" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "timezone" } }, type: { kind: "NamedType", name: { kind: "Name", value: "String" } }, directives: [] }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", alias: { kind: "Name", value: "event" }, name: { kind: "Name", value: "Core_event" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "_id" }, value: { kind: "Variable", name: { kind: "Name", value: "eventId" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "eventPerson" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "withEvent" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "eventId" }, value: { kind: "Variable", name: { kind: "Name", value: "eventId" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "meetingSlotsByDayWithState" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "dateRange" }, value: { kind: "Variable", name: { kind: "Name", value: "dateRange" } } }, { kind: "Argument", name: { kind: "Name", value: "timezone" }, value: { kind: "Variable", name: { kind: "Name", value: "timezone" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "nextDay" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "slotsByDay" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "slots" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "starts" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "ends" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "state" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "blockingMeeting" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "roundtable" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }] } }, { kind: "Field", name: { kind: "Name", value: "participants" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "person" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "firstName" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "lastName" }, arguments: [], directives: [] }] } }] } }] } }] } }] } }] } }] } }] } }] } }] } }] };

  // src/attendee-at-time.graphql
  var attendee_at_time_default = { kind: "Document", definitions: [{ kind: "OperationDefinition", operation: "query", name: { kind: "Name", value: "SlotCheckerAttendeeAtTime" }, variableDefinitions: [{ kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "viewId" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "search" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "String" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "filters" } }, type: { kind: "ListType", type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "Core_EventPeopleListViewFilterInput" } } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "after" } }, type: { kind: "NamedType", name: { kind: "Name", value: "String" } }, directives: [] }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", alias: { kind: "Name", value: "view" }, name: { kind: "Name", value: "Core_eventPeopleListView" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "viewId" }, value: { kind: "Variable", name: { kind: "Name", value: "viewId" } } }, { kind: "Argument", name: { kind: "Name", value: "search" }, value: { kind: "Variable", name: { kind: "Name", value: "search" } } }, { kind: "Argument", name: { kind: "Name", value: "filters" }, value: { kind: "Variable", name: { kind: "Name", value: "filters" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", alias: { kind: "Name", value: "people" }, name: { kind: "Name", value: "peopleViewFeaturedCards" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "cursor" }, value: { kind: "ObjectValue", fields: [{ kind: "ObjectField", name: { kind: "Name", value: "first" }, value: { kind: "IntValue", value: "30" } }, { kind: "ObjectField", name: { kind: "Name", value: "after" }, value: { kind: "Variable", name: { kind: "Name", value: "after" } } }] } }, { kind: "Argument", name: { kind: "Name", value: "includeSelf" }, value: { kind: "BooleanValue", value: true } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "nodes" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }] } }, { kind: "Field", name: { kind: "Name", value: "pageInfo" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "hasNextPage" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "endCursor" }, arguments: [], directives: [] }] } }] } }] } }] } }] };

  // src/filter-times.graphql
  var filter_times_default = { kind: "Document", definitions: [{ kind: "OperationDefinition", operation: "query", name: { kind: "Name", value: "SlotCheckerFilterTimes" }, variableDefinitions: [{ kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "viewId" } }, type: { kind: "NonNullType", type: { kind: "NamedType", name: { kind: "Name", value: "ID" } } }, directives: [] }, { kind: "VariableDefinition", variable: { kind: "Variable", name: { kind: "Name", value: "after" } }, type: { kind: "NamedType", name: { kind: "Name", value: "String" } }, directives: [] }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", alias: { kind: "Name", value: "view" }, name: { kind: "Name", value: "Core_eventPeopleListView" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "viewId" }, value: { kind: "Variable", name: { kind: "Name", value: "viewId" } } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "availabilityFilter" }, arguments: [{ kind: "Argument", name: { kind: "Name", value: "cursor" }, value: { kind: "ObjectValue", fields: [{ kind: "ObjectField", name: { kind: "Name", value: "first" }, value: { kind: "IntValue", value: "100" } }, { kind: "ObjectField", name: { kind: "Name", value: "after" }, value: { kind: "Variable", name: { kind: "Name", value: "after" } } }] } }], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "nodes" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "id" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "starts" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "ends" }, arguments: [], directives: [] }] } }, { kind: "Field", name: { kind: "Name", value: "pageInfo" }, arguments: [], directives: [], selectionSet: { kind: "SelectionSet", selections: [{ kind: "Field", name: { kind: "Name", value: "hasNextPage" }, arguments: [], directives: [] }, { kind: "Field", name: { kind: "Name", value: "endCursor" }, arguments: [], directives: [] }] } }] } }] } }] } }] };

  // src/availability.js
  var day = 864e5;
  var isoDay = (date) => new Date(date).toISOString().slice(0, 10);
  var interval = (slot) => Date.parse(slot.starts) + "/" + Date.parse(slot.ends);
  var cached;
  function forgetAvailability() {
    cached = null;
  }
  async function mySlots(ctx, signal, fresh) {
    const eventId = ctx.listVariables.eventId;
    const self = ctx.participantIds.find((id) => id !== ctx.listVariables.peopleIds[0]);
    const key = JSON.stringify([eventId, self, ctx.timeZone]);
    if (!fresh && cached?.key === key && cached.client === ctx.client && Date.now() - cached.time < 3e4) return cached.slots;
    const result = /* @__PURE__ */ new Map();
    let start = isoDay(Date.now() - day);
    while (start) {
      const variables = { eventId, timezone: ctx.timeZone, dateRange: { start, end: isoDay(Date.parse(start) + 87 * day) } };
      const data = await read(ctx, my_availability_default, variables, signal);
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
  async function meetingOptions(ctx, signal, fresh = false) {
    const [offered, own] = await Promise.all([availableSlots(ctx, signal), mySlots(ctx, signal, fresh)]);
    const byTime = new Map(own.map((slot) => [interval(slot), slot]));
    const offeredTimes = new Set(offered.slots.map(interval));
    const restrictions = own.filter((s) => {
      if (s.state !== "BLOCKED_BY_MEETING") return s.state === "DISABLED";
      const meeting = s.blockingMeeting;
      const participants = new Set(meeting?.participants?.map((p) => p?.id).filter(Boolean));
      return !meeting?.roundtable?.id && participants.size <= 2;
    });
    function candidate(slot) {
      if (!byTime.has(interval(slot))) return { slot, unknown: true };
      const overlaps = restrictions.filter((s) => Date.parse(s.starts) < Date.parse(slot.ends) && Date.parse(slot.starts) < Date.parse(s.ends));
      return { slot, disabled: overlaps.some((s) => s.state === "DISABLED"), meetings: overlaps.map((s) => s.blockingMeeting) };
    }
    return {
      partial: offered.partial,
      offered: offered.slots.map(candidate).filter((c) => !c.disabled),
      booked: restrictions.filter((s) => s.state === "BLOCKED_BY_MEETING" && !offeredTimes.has(interval(s))).map(candidate).filter((c) => !c.disabled && Date.parse(c.slot.starts) > Date.now())
    };
  }
  function meetingName(meeting, self, guest) {
    const people = meeting?.participants?.map((p) => p?.person);
    if (!meeting?.id || meeting.roundtable || people?.length !== 2 || !people.some((p) => p?.id === self)) return null;
    const other = people.find((p) => p?.id && p.id !== self);
    if (!other || other.id === guest) return null;
    const name = [other.firstName, other.lastName].filter(Boolean).join(" ");
    return name && "Your one-to-one with " + name;
  }
  async function checkCandidate(ctx, candidate, signal) {
    if (candidate.unknown) throw Error("Time missing from your availability");
    const { slot, meetings } = candidate;
    const guest = ctx.listVariables.peopleIds[0];
    const self = ctx.participantIds.find((id) => id !== guest);
    const labels = /* @__PURE__ */ new Map();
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
    if (otherSessions) labels.set("guest", otherSessions === 1 ? "Their session \xB7 title private" : "Their sessions \xB7 titles private");
    if (!labels.size) return { status: "clear" };
    return { status: "conflict", alternative: { slot, kind: meetings.length ? "meeting" : "session", labels: [...labels.values()] } };
  }
  function peopleViewId() {
    const parts = location.pathname.split("/");
    if (parts[1] !== "event") return null;
    const prefix = "/event/" + parts[2] + "/people/";
    const path2 = location.pathname.startsWith(prefix) ? location.pathname : [...document.querySelectorAll('a[href*="/people/"]')].map((a) => new URL(a.href)).find((url) => url.origin === location.origin && url.pathname.startsWith(prefix))?.pathname;
    const id = path2?.slice(prefix.length).split("/")[0];
    return id ? decodeURIComponent(id) : null;
  }
  async function filterChoices(ctx, viewId, signal) {
    const choices = /* @__PURE__ */ new Map(), cursors = /* @__PURE__ */ new Set();
    let after = null;
    do {
      const { view } = await read(ctx, filter_times_default, { viewId, after }, signal);
      const page = view?.availabilityFilter;
      if (view?.id !== viewId || !page) return choices;
      if (!Array.isArray(page.nodes) || !page.nodes.every(validSlot) || typeof page.pageInfo?.hasNextPage !== "boolean") throw Error("Incomplete availability filter");
      page.nodes.forEach((slot) => choices.set(interval(slot), slot.id));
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
    const cursors = /* @__PURE__ */ new Set();
    let after = null;
    do {
      const { view } = await read(ctx, attendee_at_time_default, { viewId, search, filters, after }, signal);
      const page = view?.people;
      if (view?.id !== viewId || !Array.isArray(page?.nodes) || typeof page.pageInfo?.hasNextPage !== "boolean") throw Error("Incomplete attendee filter");
      if (page.nodes.some((node) => node.id === person.id)) return true;
      if (!page.pageInfo.hasNextPage) return false;
      after = page.pageInfo.endCursor;
      if (!after || cursors.has(after)) throw Error("Repeated attendee page");
      cursors.add(after);
    } while (after);
    return false;
  }
  async function bookedAlternatives(ctx, booked, signal, person) {
    const viewId = peopleViewId();
    const options = [];
    if (!booked.length) return { options };
    try {
      const choices = viewId ? await filterChoices(ctx, viewId, signal) : /* @__PURE__ */ new Map();
      if (choices.size) person ??= await cardParticipant(ctx, signal);
      for (const candidate of booked) {
        const filterId = choices.get(interval(candidate.slot));
        if (!filterId || !person) {
          const guest = ctx.listVariables.peopleIds[0];
          const self = ctx.participantIds.find((id) => id !== guest);
          const labels = candidate.meetings.map((m) => meetingName(m, self, guest));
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
  async function nextTime(ctx, signal, person) {
    const { offered, booked } = await meetingOptions(ctx, signal);
    const alternatives = [];
    for (const candidate of offered) {
      if (Date.parse(candidate.slot.starts) <= Date.now()) continue;
      const check2 = await checkCandidate(ctx, candidate, signal);
      if (Date.parse(candidate.slot.starts) <= Date.now()) continue;
      if (check2.status === "clear") return { slot: candidate.slot };
      if (check2.alternative) alternatives.push(check2.alternative);
    }
    const { options, incomplete } = await bookedAlternatives(ctx, booked, signal, person);
    return { alternatives: alternatives.concat(options), incomplete };
  }

  // src/panel.css
  var panel_default = ':host { display:block; margin:12px 0; color:#17282a; font:14px/1.45 system-ui,sans-serif; text-align:start; }\nsection { padding:14px 16px; border:1px solid #b6cfc7; border-radius:10px; background:#f5faf8; }\nheader { display:flex; align-items:center; gap:12px; justify-content:space-between; }\nh2 + button { margin-top:7px; }\nh2 { margin:0; font:650 16px/1.3 system-ui,sans-serif; }\nbutton { border:1px solid #768a83; border-radius:5px; padding:4px 9px; background:white; color:#245547; font:inherit; cursor:pointer; }\nbutton:focus-visible { outline:2px solid #145b9d; outline-offset:2px; }\np { margin:7px 0 0; }\nsmall { display:block; margin-top:5px; color:#405a50; }\n[hidden] { display:none; }\nul { display:flex; flex-wrap:wrap; gap:6px; list-style:none; margin:9px 0 0; padding:1px; max-height:145px; overflow:auto; }\nul:empty { display:none; }\nli button { padding:4px 8px; border-color:#83b6a3; background:#e1f3ea; color:#134c39; font-variant-numeric:tabular-nums; }\nli button:hover { background:#cce8da; }\nli button[aria-pressed="true"] { background:#19573e; color:white; border-color:#19573e; }\nli button[aria-pressed="true"]::before { content:"\u2713 "; }\n';

  // src/alternatives.css
  var alternatives_default = '.alternatives { color:#26312c; font:13px/1.4 system-ui,sans-serif; max-width:100%; pointer-events:auto; }\n.alternatives summary, .alternatives li { box-sizing:border-box; padding:4px 8px; border:1px solid; border-radius:5px; }\n.alternatives summary { width:fit-content; max-width:100%; cursor:pointer; font-weight:600; overflow-wrap:anywhere; }\n.alternatives summary:focus-visible { outline:2px solid #145b9d; outline-offset:1px; }\n.alternatives ul { display:grid; gap:4px; list-style:none; padding:0; margin:5px 0; max-height:220px; overflow:auto; }\n.alternatives [data-kind="session"] { background:#fff1ab; border-color:#bc951d; color:#533c00; }\n.alternatives [data-kind="meeting"] { background:#ffe2df; border-color:#c87570; color:#752720; }\n.alternatives [data-kind="unverified"] { background:#f0f1f2; border-color:#9ca5a9; color:#35414a; }\n.alternatives li { display:grid; gap:2px; }\n';

  // src/view.js
  function slotFormatter(timeZone) {
    const dateStyle = { weekday: "short", month: "short", day: "numeric" };
    let date;
    try {
      date = new Intl.DateTimeFormat(void 0, { ...dateStyle, timeZone });
    } catch {
      date = new Intl.DateTimeFormat(void 0, dateStyle);
    }
    const name = date.resolvedOptions().timeZone;
    const time = new Intl.DateTimeFormat(void 0, { hour: "numeric", minute: "2-digit", timeZone: name });
    return { name, label(slot) {
      const start = new Date(slot.starts);
      const end = new Date(slot.ends);
      const endDay = date.format(start) === date.format(end) ? "" : date.format(end) + " ";
      return date.format(start) + " \xB7 " + time.format(start) + "\u2013" + endDay + time.format(end);
    } };
  }
  function showAlternatives(container, options, timeZone) {
    container.replaceChildren();
    const order = { session: 0, meeting: 1, unverified: 2 };
    const sorted = options.filter((o) => Date.parse(o.slot.starts) > Date.now()).sort((a, b) => order[a.kind] - order[b.kind] || Date.parse(a.slot.starts) - Date.parse(b.slot.starts));
    if (!sorted.length) return false;
    const formatter = slotFormatter(timeZone);
    const details = document.createElement("details");
    details.className = "alternatives";
    const summary = document.createElement("summary");
    const best = sorted[0];
    const prefix = { session: "Session conflict", meeting: "One-to-one conflict", unverified: "Their availability is unknown" };
    summary.dataset.kind = best.kind;
    summary.textContent = prefix[best.kind] + " \xB7 " + formatter.label(best.slot) + " \xB7 " + best.labels.join(" + ");
    const list = document.createElement("ul");
    list.setAttribute("aria-label", "Commitments by time in " + formatter.name);
    for (const option of sorted) {
      const li = document.createElement("li");
      li.dataset.kind = option.kind;
      const time = document.createElement("strong");
      time.textContent = formatter.label(option.slot) + " (" + formatter.name + ")";
      li.append(time);
      for (const label of option.labels) {
        const name = document.createElement("span");
        name.textContent = label;
        li.append(name);
      }
      if (option.kind === "unverified") li.append("Swapcard could not confirm the other attendee\u2019s availability.");
      list.append(li);
    }
    details.append(summary, list);
    summary.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      details.open = !details.open;
    });
    container.append(details);
    return true;
  }
  function makePanel(form, retry, timeZone, chooseSlot2) {
    const host = document.createElement("div");
    host.setAttribute("data-swapcard-checker", "");
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = panel_default + alternatives_default;
    const section = document.createElement("section");
    const header = document.createElement("header");
    const title = document.createElement("h2");
    title.textContent = "Times without a conflict";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Recheck";
    button.addEventListener("click", retry);
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const list = document.createElement("ul");
    list.setAttribute("aria-label", "Times without a reported conflict");
    const error = document.createElement("p");
    error.setAttribute("role", "alert");
    error.hidden = true;
    const items = /* @__PURE__ */ new Map();
    let selectedId;
    const zone = document.createElement("small");
    let formatter, shownSlots = [];
    function useTimeZone(value) {
      formatter = slotFormatter(value);
      zone.textContent = "Times in " + formatter.name;
    }
    useTimeZone(timeZone);
    header.append(title, button);
    const conflicts = document.createElement("div");
    let shownOptions = [];
    section.append(header, status, list, conflicts, zone, error);
    shadow.append(style, section);
    form.before(host);
    return {
      host,
      setAlternatives(options) {
        shownOptions = options;
        showAlternatives(conflicts, options, formatter.name);
      },
      setSelected(id) {
        if (id === selectedId) return;
        items.get(selectedId)?.firstChild.setAttribute("aria-pressed", "false");
        items.get(id)?.firstChild.setAttribute("aria-pressed", "true");
        selectedId = id;
        error.hidden = true;
      },
      showSelectionError(message = "Swapcard could not select this time. Use the Date & time picker.") {
        error.textContent = message;
        error.hidden = false;
      },
      setTimeZone(value) {
        useTimeZone(value);
        this.setAlternatives(shownOptions);
        this.update(status.textContent, shownSlots);
      },
      update(message, slots = []) {
        shownSlots = slots;
        status.textContent = message;
        const wanted = new Set(slots.map((slot) => slot.id));
        for (const [id, item] of items) {
          if (!wanted.has(id)) {
            item.remove();
            items.delete(id);
          }
        }
        slots.forEach((slot, index) => {
          let item = items.get(slot.id);
          if (!item) {
            item = document.createElement("li");
            const pick = document.createElement("button");
            pick.type = "button";
            pick.setAttribute("aria-pressed", String(slot.id === selectedId));
            pick.addEventListener("click", () => chooseSlot2(slot.id));
            item.append(pick);
            items.set(slot.id, item);
          }
          const label = formatter.label(slot);
          if (item.firstChild.textContent !== label) item.firstChild.textContent = label;
          if (list.children[index] !== item) list.insertBefore(item, list.children[index] ?? null);
        });
        zone.hidden = !slots.length;
      }
    };
  }
  function paintTiles(results, showConflicts = false) {
    for (const tile of document.querySelectorAll(tileSelector)) {
      const row = results?.get(tileId(tile));
      const status = row?.status;
      if (showConflicts && row?.alternative) {
        tile.dataset.swapcardConflictKind = row.alternative.kind;
        tile.dataset.swapcardConflictNames = row.alternative.labels.join(" + ");
      } else {
        delete tile.dataset.swapcardConflictKind;
        delete tile.dataset.swapcardConflictNames;
      }
      if (status) tile.dataset.swapcardSlotStatus = status;
      else delete tile.dataset.swapcardSlotStatus;
    }
  }

  // src/profile.js
  var visible;
  function hideProfile() {
    if (!visible) return;
    visible.controller.abort();
    clearTimeout(visible.timer);
    visible.host.remove();
    visible = null;
  }
  function showProfile(openDraft3) {
    const ctx = profileContext();
    if (!ctx) {
      hideProfile();
      return;
    }
    if (visible?.key === ctx.key && visible.button === ctx.button && visible.timeZone === ctx.timeZone && visible.host.isConnected) return;
    hideProfile();
    const host = document.createElement("div");
    host.setAttribute("data-swapcard-profile-checker", "");
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = panel_default + alternatives_default;
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = "Next conflict-free time";
    const status = document.createElement("small");
    status.setAttribute("role", "status");
    status.textContent = "Checking both schedules\u2026";
    const pick = document.createElement("button");
    pick.type = "button";
    pick.hidden = true;
    const alternatives = document.createElement("div");
    section.append(title, alternatives, pick, status);
    shadow.append(style, section);
    ctx.button.parentElement.after(host);
    const state = { ...ctx, controller: new AbortController(), host, slot: null, timer: null };
    visible = state;
    function retry() {
      if (visible !== state) return;
      forgetAvailability();
      hideProfile();
      showProfile(openDraft3);
    }
    pick.addEventListener("click", () => {
      const current = profileContext();
      if (!state.slot || current?.key !== state.key || current.button !== state.button || Date.parse(state.slot.starts) <= Date.now()) {
        retry();
        return;
      }
      pick.disabled = true;
      status.textContent = "Opening the meeting\u2026";
      clearTimeout(state.timer);
      state.timer = setTimeout(retry, 15e3);
      openDraft3(current, state.slot);
    });
    nextTime(ctx, state.controller.signal).then(({ slot, alternatives: options, incomplete }) => {
      if (visible !== state || !host.isConnected) return;
      state.slot = slot;
      if (slot) {
        const formatter = slotFormatter(ctx.timeZone);
        pick.textContent = formatter.label(slot);
        status.textContent = "Times in " + formatter.name;
        state.timer = setTimeout(retry, Math.min(2147483647, Math.max(0, Date.parse(slot.starts) - Date.now())));
      } else {
        showAlternatives(alternatives, options, ctx.timeZone);
        status.textContent = incomplete ? "No verified common time. Some times are unverified." : "No future conflict-free time for both attendees.";
        pick.textContent = "Recheck";
      }
      pick.hidden = false;
    }).catch(() => {
      if (visible !== state) return;
      status.textContent = "Swapcard could not verify the next time.";
      pick.textContent = "Retry";
      pick.hidden = false;
    });
  }

  // src/cards.js
  var cards = /* @__PURE__ */ new Map();
  var freshFor = 2 * 60 * 1e3;
  var anchored = CSS.supports("top", "anchor(top)");
  var access;
  var openDraft;
  var path;
  var paused = false;
  var running = 0;
  var serial = 0;
  var resumeAt = 0;
  var resumeTimer;
  function personId(link, slug) {
    const url = new URL(link.href, location.href);
    const match = url.pathname.match(/^\/event\/([^/]+)\/person\/([^/]+)\/?$/);
    return url.origin === location.origin && match && decodeURIComponent(match[1]) === slug ? decodeURIComponent(match[2]) : null;
  }
  function render(card, label, enabled = false, hint = label) {
    card.pick.textContent = label;
    card.pick.disabled = !enabled;
    card.pick.title = hint;
  }
  function select(card) {
    if (paused || !access || location.pathname !== path || !card.link.isConnected || personId(card.link, access.event.slug) !== card.id || cards.get(card.link) !== card) return;
    if (!card.slot || Date.parse(card.slot.starts) <= Date.now()) {
      forgetAvailability();
      card.checkedAt = 0;
      card.slot = null;
      pump();
      return;
    }
    const current = listAccess(access.event.slug);
    if (!current || current.event.id !== access.event.id || current.event.eventPerson.id !== access.event.eventPerson.id) return;
    openDraft(attendeeContext(current, card.id), card.slot, card.person);
  }
  function mount(card) {
    const host = document.createElement("span");
    host.setAttribute("data-swapcard-card-checker", "");
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = `
    :host { box-sizing:border-box; padding:3px 6px; min-height:32px; z-index:1; text-align:start; pointer-events:none; }
    button { max-width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; vertical-align:top;
      border:1px solid #83b6a3; border-radius:5px; background:#e1f3ea; color:#134c39;
      font:600 12px/18px system-ui,sans-serif; padding:2px 7px; cursor:pointer; pointer-events:auto; }
    button:hover:enabled { background:#cce8da; }
    button:disabled { color:#4c5952; background:#f4f6f4; border-color:#dbe2de; cursor:default; }
    button:focus-visible { outline:2px solid #145b9d; outline-offset:1px; }
  ` + alternatives_default;
    const pick = document.createElement("button");
    pick.type = "button";
    pick.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      select(card);
    });
    const alternatives = document.createElement("div");
    shadow.append(style, pick, alternatives);
    const content = card.link.querySelector('[class*="list__Content"], [class~="sc-7e4e7c1-5"], [class*="grid__Inner"], [class~="sc-232290ad-1"]') || card.link;
    if (anchored) {
      const name = "--swapcard-card-" + ++serial;
      const space = document.createElement("span");
      space.setAttribute("aria-hidden", "true");
      space.style.cssText = "display:block;align-self:stretch;min-height:32px;anchor-name:" + name;
      content.append(space);
      host.style.cssText = "display:block;position:absolute;position-anchor:" + name + ";top:anchor(top);left:anchor(left);width:anchor-size(width);";
      card.link.after(host);
      card.space = space;
      card.resize = new ResizeObserver(() => {
        space.style.height = Math.ceil(host.getBoundingClientRect().height) + "px";
      });
      card.resize.observe(host);
    } else {
      host.style.display = "block";
      content.append(host);
    }
    Object.assign(card, { pick, host, alternatives });
    render(card, "Checking availability\u2026");
  }
  async function check(card) {
    const ctx = attendeeContext(access, card.id);
    const controller = new AbortController();
    card.controller = controller;
    running++;
    card.pick.hidden = false;
    card.alternatives.replaceChildren();
    render(card, "Checking availability\u2026");
    try {
      const person = await cardParticipant(ctx, controller.signal);
      const result = person ? await nextTime(ctx, controller.signal, person) : {};
      const slot = result.slot;
      controller.signal.throwIfAborted();
      card.person = person;
      card.slot = slot;
      card.checkedAt = Date.now();
      if (!person) render(card, "Meetings unavailable");
      else if (!slot) {
        const shown = showAlternatives(card.alternatives, result.alternatives, ctx.timeZone);
        render(card, result.incomplete ? "Some times unverified \xB7 Retry" : shown ? "Recheck" : "No conflict-free time \xB7 Recheck", true);
        card.alternatives.after(card.pick);
      } else {
        const formatter = slotFormatter(ctx.timeZone);
        const start = new Intl.DateTimeFormat(void 0, {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          timeZoneName: "short",
          timeZone: formatter.name
        });
        render(
          card,
          "Next free \xB7 " + start.format(new Date(slot.starts)),
          true,
          "Select " + formatter.label(slot) + " (" + formatter.name + ") with " + [person.firstName, person.lastName].filter(Boolean).join(" ")
        );
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        card.slot = null;
        card.checkedAt = Date.now();
        render(card, "Retry availability check", true);
        if (err?.networkError?.statusCode === 429) {
          resumeAt = Date.now() + 3e4;
          clearTimeout(resumeTimer);
          resumeTimer = setTimeout(pump, 30050);
        }
      }
    } finally {
      card.controller = null;
      running--;
      pump();
    }
  }
  function pump() {
    if (paused || !access || document.hidden || resumeAt > Date.now()) return;
    for (const card of cards.values()) {
      if (running >= 2) return;
      if (card.visible && card.host?.isConnected && !card.controller && !card.checkedAt) check(card);
    }
  }
  var observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const card = cards.get(entry.target);
      if (!card) continue;
      card.visible = entry.isIntersecting;
      if (!card.visible) {
        card.controller?.abort();
        continue;
      }
      if (!card.host) mount(card);
      if (Date.now() - card.checkedAt >= freshFor || card.slot && Date.parse(card.slot.starts) <= Date.now()) card.checkedAt = 0;
    }
    pump();
  });
  function removeCard(card) {
    card.resize?.disconnect();
    observer.unobserve(card.link);
    card.controller?.abort();
    card.host?.remove();
    card.space?.remove();
    cards.delete(card.link);
  }
  function clearCards() {
    access = null;
    for (const card of cards.values()) removeCard(card);
    clearTimeout(resumeTimer);
    resumeAt = 0;
  }
  function pauseCards() {
    if (paused) return;
    paused = true;
    for (const card of cards.values()) card.controller?.abort();
  }
  function showCards(open) {
    const route = location.pathname.match(/^\/event\/([^/]+)\/people\/[^/]+\/?$/);
    const current = route && listAccess(decodeURIComponent(route[1]));
    if (!current || path !== location.pathname || current.event.id !== access?.event.id || current.event.eventPerson.id !== access?.event.eventPerson.id || current.timeZone !== access?.timeZone) clearCards();
    if (!current) return;
    path = location.pathname;
    access = current;
    openDraft = open;
    paused = false;
    for (const card of cards.values()) {
      if (!card.link.isConnected || personId(card.link, current.event.slug) !== card.id || card.host && (!card.host.isConnected || card.space?.isConnected === false)) removeCard(card);
    }
    for (const link of document.querySelectorAll('a[href*="/person/"]')) {
      if (cards.has(link)) continue;
      const id = personId(link, current.event.slug);
      if (!id || id === current.event.eventPerson.id) continue;
      cards.set(link, { link, id, checkedAt: 0 });
      observer.observe(link);
    }
    pump();
  }

  // src/index.js
  var active;
  var scheduled = false;
  var poll;
  var requested;
  function openDraft2(ctx, slot, person) {
    requested = { key: ctx.key, id: slot.id, path: location.pathname, expires: Date.now() + 15e3, person, slug: ctx.event.slug };
    pauseCards();
    if (person) ctx.openMeeting();
    else ctx.button.click();
    scheduleRefresh();
  }
  function cancelRequested(event) {
    if (event.isTrusted) requested = null;
  }
  document.addEventListener("click", cancelRequested, true);
  document.addEventListener("keydown", cancelRequested, true);
  function dispose() {
    if (!active) return;
    active.controller.abort();
    active.panel.host.remove();
    paintTiles(null);
    active = null;
  }
  function refresh() {
    scheduled = false;
    if (requested && (requested.path !== location.pathname || requested.expires < Date.now())) requested = null;
    if (requested?.person) {
      const picker = document.querySelector('[class*="participants__Wrapper"], [class~="sc-38da3672-0"]');
      const target = picker || document.querySelector(formSelector);
      if (target && fillEmptyDraft(target, requested)) requested.person = null;
    }
    const forms = [...document.querySelectorAll(formSelector)].filter((el) => el.getClientRects().length);
    const form = forms.length === 1 ? forms[0] : null;
    if (!form) {
      if (active || requested?.path !== location.pathname) requested = null;
      dispose();
      clearInterval(poll);
      poll = null;
      if (document.querySelector('[class*="time-slot-availability__Wrapper"], [class~="sc-219463a4-0"]')) {
        clearCards();
        hideProfile();
        forgetAvailability();
      } else if (forms.length || requested) {
        hideProfile();
        pauseCards();
      } else {
        showProfile(openDraft2);
        showCards(openDraft2);
      }
      return;
    }
    hideProfile();
    pauseCards();
    poll ??= setInterval(refresh, 700);
    const ctx = meetingContext(form);
    if (requested && (requested.path !== location.pathname || requested.expires < Date.now() || ctx && requested.key !== ctx.key)) requested = null;
    if (active?.form === form && active.key === ctx?.key && active.panel.host.isConnected) {
      active.panel.setSelected(ctx?.selectedId);
      if (active.timeZone !== ctx?.timeZone) {
        active.timeZone = ctx?.timeZone;
        active.panel.setTimeZone(active.timeZone);
      }
      paintTiles(active.results, active.showAlternatives);
      return;
    }
    dispose();
    const session = {
      form,
      key: ctx?.key,
      timeZone: ctx?.timeZone,
      results: /* @__PURE__ */ new Map(),
      controller: new AbortController(),
      panel: makePanel(form, () => {
        dispose();
        refresh();
      }, ctx?.timeZone, (id) => chooseSlot(session, id))
    };
    session.panel.setSelected(ctx?.selectedId);
    active = session;
    if (ctx) scan(session, ctx);
    else session.panel.update("Waiting for Swapcard to identify both attendees. Open a one-to-one meeting to check times.");
  }
  function chooseSlot(session, id) {
    if (active !== session || !session.form.isConnected) return;
    const ctx = meetingContext(session.form);
    const slot = session.results.get(id);
    if (!ctx || ctx.key !== session.key || slot?.status !== "clear") {
      refresh();
      return;
    }
    if (ctx.selectedId === id) return;
    if (!ctx.setSlot) {
      session.panel.showSelectionError();
      return;
    }
    const { status, alternative, ...nativeSlot } = slot;
    ctx.setSlot(nativeSlot);
    scheduleRefresh();
  }
  function scheduleRefresh() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(refresh);
    }
  }
  function scanIsCurrent(session) {
    if (active !== session || session.controller.signal.aborted) return false;
    if (!session.form.isConnected || !session.form.getClientRects().length || meetingContext(session.form)?.key !== session.key) {
      refresh();
      return false;
    }
    return true;
  }
  function report(session, message) {
    const clear = [...session.results.values()].filter((row) => row.status === "clear");
    clear.sort((a, b) => Date.parse(a.starts) - Date.parse(b.starts));
    session.panel.update(message, clear);
    paintTiles(session.results);
  }
  async function scan(session, ctx) {
    const signal = session.controller.signal;
    session.panel.update("Finding meeting times for both attendees\u2026");
    let result;
    try {
      result = await meetingOptions(ctx, signal, true);
    } catch {
      if (scanIsCurrent(session)) session.panel.update("Swapcard could not load meeting times. Use Recheck to try again.");
      return;
    }
    if (!scanIsCurrent(session)) return;
    const { partial, booked } = result;
    const slots = result.offered.filter(({ slot }) => Date.parse(slot.starts) > Date.now());
    const intent = requested;
    if (intent) {
      const index = slots.findIndex(({ slot }) => slot.id === intent.id);
      if (index < 0) {
        requested = null;
        session.panel.showSelectionError("Swapcard could not confirm the selected time. Choose another time.");
      } else {
        slots.unshift(...slots.splice(index, 1));
      }
    }
    if (!slots.length) {
      session.panel.update(partial ? "Swapcard could not load the meeting times. Use Recheck to try again." : "Swapcard has no available meeting times for these attendees.");
      if (!partial) await showBooked([]);
      return;
    }
    let failures = 0;
    let unknown = 0;
    let conflicts = 0;
    session.panel.update("Checking " + slots.length + " meeting times\u2026");
    for (const candidate of slots) {
      const { slot } = candidate;
      if (!scanIsCurrent(session)) return;
      let status, alternative;
      try {
        ({ status, alternative } = await checkCandidate(ctx, candidate, signal));
        failures = 0;
      } catch (error) {
        status = "unknown";
        unknown++;
        failures++;
        if ([401, 403, 429].includes(error?.networkError?.statusCode)) failures = 3;
      }
      if (!scanIsCurrent(session)) return;
      if (status === "conflict") conflicts++;
      session.results.set(slot.id, { ...slot, status, alternative });
      if (intent && requested === intent && slot.id === intent.id) {
        requested = null;
        if (status === "clear" && Date.parse(slot.starts) > Date.now()) {
          if (!meetingContext(session.form)?.selectedId) chooseSlot(session, slot.id);
        } else {
          session.panel.showSelectionError("This time is no longer verified as conflict-free. Choose another time.");
        }
      }
      report(session, "Checked " + session.results.size + " of " + slots.length + " times\u2026");
      if (failures >= 3 || session.results.size === slots.length) break;
      await new Promise((resolve) => setTimeout(resolve, 175));
    }
    if (!scanIsCurrent(session)) return;
    unknown += slots.length - session.results.size;
    const clear = slots.length - conflicts - unknown;
    const counts = [clear + " without a conflict", conflicts + " with a conflict"];
    if (unknown) counts.push(unknown + " unverified");
    const coverage = partial ? " Swapcard could not load the full list." : "";
    report(session, counts.join(" \xB7 ") + "." + coverage);
    if (!clear && !partial && !unknown) await showBooked([...session.results.values()].flatMap((row) => row.alternative ? [row.alternative] : []));
    async function showBooked(options) {
      session.showAlternatives = true;
      paintTiles(session.results, true);
      session.panel.setAlternatives(options);
      const extra = await bookedAlternatives(ctx, booked, signal).catch(() => ({ options: [], incomplete: true }));
      if (!scanIsCurrent(session)) return;
      session.panel.setAlternatives(options.concat(extra.options));
      if (extra.incomplete) session.panel.showSelectionError("Swapcard could not verify all times that overlap a meeting.");
    }
  }
  new MutationObserver(scheduleRefresh).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href"] });
  document.addEventListener("visibilitychange", scheduleRefresh);
  window.addEventListener("pagehide", () => {
    requested = null;
    hideProfile();
    clearCards();
    dispose();
  });
  window.addEventListener("pageshow", scheduleRefresh);
  refresh();
})();
