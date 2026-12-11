import { fillEmptyDraft, formSelector, meetingContext } from "./swapcard.js";
import { meetingOptions, checkCandidate, bookedAlternatives, forgetAvailability } from "./availability.js";
import { showProfile, hideProfile } from "./profile.js";
import { showCards, pauseCards, clearCards } from "./cards.js";
import { makePanel, paintTiles } from "./view.js";

let active;
let scheduled = false;
let poll;
let requested;

function openDraft(ctx, slot, person) {
  requested = { key: ctx.key, id: slot.id, path: location.pathname, expires: Date.now() + 15000, person, slug: ctx.event.slug };
  pauseCards();
  if (person) ctx.openMeeting();
  else ctx.button.click();
  scheduleRefresh();
}

// A manual action takes precedence over a profile selection waiting on the network.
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
  const forms = [...document.querySelectorAll(formSelector)].filter(el => el.getClientRects().length);
  const form = forms.length === 1 ? forms[0] : null;
  if (!form) {
    if (active || requested?.path !== location.pathname) requested = null;
    dispose();
    clearInterval(poll);
    poll = null;
    if (document.querySelector('[class*="time-slot-availability__Wrapper"], [class~="sc-219463a4-0"]')) {
      clearCards(); hideProfile(); forgetAvailability();
    } else if (forms.length || requested) { hideProfile(); pauseCards(); }
    else { showProfile(openDraft); showCards(openDraft); }
    return;
  }
  hideProfile();
  pauseCards();
  // Hook state can settle without a DOM change. Poll only while the form is open.
  poll ??= setInterval(refresh, 700);
  const ctx = meetingContext(form);
  if (requested && (requested.path !== location.pathname || requested.expires < Date.now() ||
      (ctx && requested.key !== ctx.key))) requested = null;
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
    form, key: ctx?.key, timeZone: ctx?.timeZone, results: new Map(), controller: new AbortController(),
    panel: makePanel(form, () => { dispose(); refresh(); }, ctx?.timeZone, id => chooseSlot(session, id))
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
  if (!session.form.isConnected || !session.form.getClientRects().length ||
      meetingContext(session.form)?.key !== session.key) {
    refresh();
    return false;
  }
  return true;
}

function report(session, message) {
  const clear = [...session.results.values()].filter(row => row.status === "clear");
  clear.sort((a, b) => Date.parse(a.starts) - Date.parse(b.starts));
  session.panel.update(message, clear);
  paintTiles(session.results);
}

async function scan(session, ctx) {
  const signal = session.controller.signal;
  session.panel.update("Finding meeting times for both attendees…");
  let result;
  try {
    result = await meetingOptions(ctx, signal, true);
  } catch {
    if (scanIsCurrent(session)) session.panel.update("Swapcard could not load meeting times. Use Recheck to try again.");
    return;
  }
  if (!scanIsCurrent(session)) return;
  const { partial, booked } = result;
  const slots = result.offered.filter(({slot}) => Date.parse(slot.starts) > Date.now());
  const intent = requested;
  if (intent) {
    const index = slots.findIndex(({slot}) => slot.id === intent.id);
    if (index < 0) {
      requested = null;
      session.panel.showSelectionError("Swapcard could not confirm the selected time. Choose another time.");
    } else {
      // Recheck the chosen slot first with this draft's own participant IDs.
      slots.unshift(...slots.splice(index, 1));
    }
  }
  if (!slots.length) {
    session.panel.update(partial ? "Swapcard could not load the meeting times. Use Recheck to try again."
      : "Swapcard has no available meeting times for these attendees.");
    if (!partial) await showBooked([]);
    return;
  }
  let failures = 0;
  let unknown = 0;
  let conflicts = 0;
  session.panel.update("Checking " + slots.length + " meeting times…");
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
    report(session, "Checked " + session.results.size + " of " + slots.length + " times…");
    if (failures >= 3 || session.results.size === slots.length) break;
    await new Promise(resolve => setTimeout(resolve, 175));
  }
  if (!scanIsCurrent(session)) return;
  unknown += slots.length - session.results.size;
  const clear = slots.length - conflicts - unknown;
  const counts = [clear + " without a conflict", conflicts + " with a conflict"];
  if (unknown) counts.push(unknown + " unverified");
  const coverage = partial ? " Swapcard could not load the full list." : "";
  report(session, counts.join(" · ") + "." + coverage);
  if (!clear && !partial && !unknown) await showBooked([...session.results.values()].flatMap(row => row.alternative ? [row.alternative] : []));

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
window.addEventListener("pagehide", () => { requested = null; hideProfile(); clearCards(); dispose(); });
window.addEventListener("pageshow", scheduleRefresh);
refresh();
