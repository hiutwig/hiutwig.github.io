(() => {
  const walkthrough = document.querySelector(".walkthrough");
  const layout = walkthrough.querySelector(".walk-layout");
  const navigation = walkthrough.querySelector(".step-nav");
  const links = [...navigation.querySelectorAll("a")];
  const screens = [...walkthrough.querySelectorAll(".screen")];
  const byId = new Map(screens.map((screen) => [screen.id, screen]));

  const picker = document.createElement("label");
  picker.className = "mobile-picker";
  picker.append("Screen");
  const select = document.createElement("select");
  for (const screen of screens) {
    select.add(new Option(screen.querySelector("h3").textContent, screen.id));
  }
  picker.append(select);
  layout.insertBefore(picker, navigation);

  function show(id) {
    const current = byId.get(id) || screens[0];
    for (const screen of screens) screen.hidden = screen !== current;
    for (const link of links) {
      if (link.hash.slice(1) === current.id) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    }
    select.value = current.id;
    return current;
  }

  function navigate(id, focusTitle) {
    if (location.hash.slice(1) !== id) history.pushState(null, "", "#" + id);
    const current = show(id);
    if (focusTitle) current.querySelector("h3").focus({ preventScroll: true });
  }

  walkthrough.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.hash.slice(1);
    if (!byId.has(id)) return;
    event.preventDefault();
    navigate(id, !navigation.contains(link));
  });
  select.addEventListener("change", () => navigate(select.value, false));
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  walkthrough.classList.add("is-interactive");
  show(location.hash.slice(1));
})();
