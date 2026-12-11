import { attendeeContext, cardParticipant, listAccess } from "./swapcard.js";
import { nextTime, forgetAvailability } from "./availability.js";
import { alternativeCSS, showAlternatives, slotFormatter } from "./view.js";

const cards = new Map();
const freshFor = 2 * 60 * 1000;
const anchored = CSS.supports("top", "anchor(top)");
let access, openDraft, path, paused = false, running = 0, serial = 0;
let resumeAt = 0, resumeTimer;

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
  if (paused || !access || location.pathname !== path || !card.link.isConnected ||
      personId(card.link, access.event.slug) !== card.id || cards.get(card.link) !== card) return;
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
  ` + alternativeCSS;
  const pick = document.createElement("button");
  pick.type = "button";
  pick.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    select(card);
  });
  const alternatives = document.createElement("div");
  shadow.append(style, pick, alternatives);
  // Keep the shortcut outside the profile link, while reserving its space in
  // the same grid cell. Older Chromium versions use an inline shadow button.
  const content = card.link.querySelector('[class*="list__Content"], [class~="sc-7e4e7c1-5"], [class*="grid__Inner"], [class~="sc-232290ad-1"]') || card.link;
  if (anchored) {
    const name = "--swapcard-card-" + ++serial;
    const space = document.createElement("span");
    space.setAttribute("aria-hidden", "true");
    space.style.cssText = "display:block;align-self:stretch;min-height:32px;anchor-name:" + name;
    content.append(space);
    host.style.cssText = "display:block;position:absolute;position-anchor:" + name +
      ";top:anchor(top);left:anchor(left);width:anchor-size(width);";
    card.link.after(host);
    card.space = space;
    card.resize = new ResizeObserver(() => { space.style.height = Math.ceil(host.getBoundingClientRect().height) + "px"; });
    card.resize.observe(host);
  } else {
    host.style.display = "block";
    content.append(host);
  }
  Object.assign(card, { pick, host, alternatives });
  render(card, "Checking availability…");
}

async function check(card) {
  const ctx = attendeeContext(access, card.id);
  const controller = new AbortController();
  card.controller = controller;
  running++;
  card.pick.hidden = false;
  card.alternatives.replaceChildren();
  render(card, "Checking availability…");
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
      render(card, result.incomplete ? "Some times unverified · Retry" : shown ? "Recheck" : "No conflict-free time · Recheck", true);
      card.alternatives.after(card.pick);
    }
    else {
      const formatter = slotFormatter(ctx.timeZone);
      const start = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric",
        hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: formatter.name });
      render(card, "Next free · " + start.format(new Date(slot.starts)), true,
        "Select " + formatter.label(slot) + " (" + formatter.name + ") with " + [person.firstName, person.lastName].filter(Boolean).join(" "));
    }
  } catch (err) {
    if (!controller.signal.aborted) {
      card.slot = null;
      card.checkedAt = Date.now();
      render(card, "Retry availability check", true);
      if (err?.networkError?.statusCode === 429) {
        resumeAt = Date.now() + 30000;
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

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const card = cards.get(entry.target);
    if (!card) continue;
    card.visible = entry.isIntersecting;
    if (!card.visible) { card.controller?.abort(); continue; }
    if (!card.host) mount(card);
    if (Date.now() - card.checkedAt >= freshFor || (card.slot && Date.parse(card.slot.starts) <= Date.now())) card.checkedAt = 0;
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

export function clearCards() {
  access = null;
  for (const card of cards.values()) removeCard(card);
  clearTimeout(resumeTimer);
  resumeAt = 0;
}

export function pauseCards() {
  if (paused) return;
  paused = true;
  for (const card of cards.values()) card.controller?.abort();
}

export function showCards(open) {
  const route = location.pathname.match(/^\/event\/([^/]+)\/people\/[^/]+\/?$/);
  const current = route && listAccess(decodeURIComponent(route[1]));
  if (!current || path !== location.pathname || current.event.id !== access?.event.id ||
      current.event.eventPerson.id !== access?.event.eventPerson.id || current.timeZone !== access?.timeZone) clearCards();
  if (!current) return;
  path = location.pathname;
  access = current;
  openDraft = open;
  paused = false;
  for (const card of cards.values()) {
    if (!card.link.isConnected || personId(card.link, current.event.slug) !== card.id ||
        (card.host && (!card.host.isConnected || card.space?.isConnected === false))) removeCard(card);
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
