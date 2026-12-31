let toggle: HTMLLabelElement | undefined;

// A short buzz on phones. iOS has no vibrate(), but toggling a native switch can give a tick.
export function haptic(pattern: number | number[] = 10) {
  if (!matchMedia("(pointer: coarse)").matches) return;
  if ("vibrate" in navigator) {
    navigator.vibrate(pattern);
    return;
  }
  if (!toggle) {
    toggle = document.createElement("label");
    toggle.style.display = "none";
    toggle.ariaHidden = "true";
    toggle.innerHTML = '<input type="checkbox" switch>';
    document.body.append(toggle);
  }
  toggle.click();
}
