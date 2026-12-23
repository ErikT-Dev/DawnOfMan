export const STAND_IN_TURNSTILE_SCRIPT = `
(() => {
  const places = new Map();

  function addTickBox(place, onTick) {
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.style.width = "24px";
    box.style.height = "24px";
    box.addEventListener("change", onTick);
    label.append(box, "I am a person");
    place.append(label);
  }

  window.turnstile = {
    render(place, options) {
      const id = "stand-in-" + String(places.size + 1);
      places.set(id, place);
      const pass = () => options.callback(crypto.randomUUID());
      switch (window.humanCheckStandIn) {
        case "asks_to_tick":
          addTickBox(place, pass);
          break;
        case "is_refused":
          setTimeout(() => options.callback("refused"));
          break;
        case "breaks":
          setTimeout(() => options["error-callback"]("300010"));
          break;
        default:
          setTimeout(pass);
      }
      return id;
    },
    remove(id) {
      places.get(id)?.replaceChildren();
    },
  };
})();
`;
