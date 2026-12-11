import css from "./panel.css";
import alternativeCSS from "./alternatives.css";
import { tileId, tileSelector } from "./swapcard.js";

export function slotFormatter(timeZone) {
  const dateStyle = { weekday: "short", month: "short", day: "numeric" };
  let date;
  try {
    date = new Intl.DateTimeFormat(undefined, { ...dateStyle, timeZone });
  } catch {
    date = new Intl.DateTimeFormat(undefined, dateStyle);
  }
  const name = date.resolvedOptions().timeZone;
  const time = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone: name });
  return { name, label(slot) {
    const start = new Date(slot.starts);
    const end = new Date(slot.ends);
    const endDay = date.format(start) === date.format(end) ? "" : date.format(end) + " ";
    return date.format(start) + " · " + time.format(start) + "–" + endDay + time.format(end);
  } };
}

export { alternativeCSS };

export function showAlternatives(container, options, timeZone) {
  container.replaceChildren();
  const order = { session: 0, meeting: 1, unverified: 2 };
  const sorted = options.filter(o => Date.parse(o.slot.starts) > Date.now()).sort((a, b) =>
    order[a.kind] - order[b.kind] || Date.parse(a.slot.starts) - Date.parse(b.slot.starts));
  if (!sorted.length) return false;
  const formatter = slotFormatter(timeZone);
  const details = document.createElement("details");
  details.className = "alternatives";
  const summary = document.createElement("summary");
  const best = sorted[0];
  const prefix = {session: "Session conflict", meeting: "One-to-one conflict", unverified: "Their availability is unknown"};
  summary.dataset.kind = best.kind;
  summary.textContent = prefix[best.kind] + " · " + formatter.label(best.slot) + " · " + best.labels.join(" + ");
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
    if (option.kind === "unverified") li.append("Swapcard could not confirm the other attendee’s availability.");
    list.append(li);
  }
  details.append(summary, list);
  // A fallback layout on older browsers places the widget inside a profile link.
  summary.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    details.open = !details.open;
  });
  container.append(details);
  return true;
}

export function makePanel(form, retry, timeZone, chooseSlot) {
  const host = document.createElement("div");
  host.setAttribute("data-swapcard-checker", "");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = css + alternativeCSS;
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
  const items = new Map();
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
      // Keep the same buttons as the scan adds results so pointer and keyboard
      // activation can finish and the focused time stays focused.
      const wanted = new Set(slots.map(slot => slot.id));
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
          pick.addEventListener("click", () => chooseSlot(slot.id));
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

export function paintTiles(results, showConflicts = false) {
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
