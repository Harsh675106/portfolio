/** Tiny event bridge so any button can open the command palette without prop drilling. */
export const PALETTE_EVENT = "hk:palette";

export function openPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

export const isMac = () =>
  typeof navigator !== "undefined" &&
  /mac|iphone|ipad/i.test(navigator.userAgentData?.platform ?? navigator.platform ?? "");
