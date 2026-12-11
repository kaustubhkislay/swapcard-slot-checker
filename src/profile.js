import { profileContext } from "./swapcard.js";
import { nextTime, forgetAvailability } from "./availability.js";
import { slotFormatter, showAlternatives, alternativeCSS } from "./view.js";
import css from "./panel.css";

let visible;

export function hideProfile() {
  if (!visible) return;
  visible.controller.abort();
  clearTimeout(visible.timer);
  visible.host.remove();
  visible = null;
}

export function showProfile(openDraft) {
  const ctx = profileContext();
  if (!ctx) {
    hideProfile();
    return;
  }
  if (visible?.key === ctx.key && visible.button === ctx.button &&
      visible.timeZone === ctx.timeZone && visible.host.isConnected) return;
  hideProfile();
  const host = document.createElement("div");
  host.setAttribute("data-swapcard-profile-checker", "");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = css + alternativeCSS;
  const section = document.createElement("section");
  const title = document.createElement("h2");
  title.textContent = "Next conflict-free time";
  const status = document.createElement("small");
  status.setAttribute("role", "status");
  status.textContent = "Checking both schedules…";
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
    showProfile(openDraft);
  }

  pick.addEventListener("click", () => {
    const current = profileContext();
    if (!state.slot || current?.key !== state.key || current.button !== state.button ||
        Date.parse(state.slot.starts) <= Date.now()) {
      retry();
      return;
    }
    pick.disabled = true;
    status.textContent = "Opening the meeting…";
    clearTimeout(state.timer);
    state.timer = setTimeout(retry, 15000);
    openDraft(current, state.slot);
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
