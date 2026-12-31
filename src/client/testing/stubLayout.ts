Reflect.defineProperty(Element.prototype, "scrollTo", { value: () => undefined });
Reflect.defineProperty(Element.prototype, "scrollIntoView", { value: () => undefined });
Reflect.defineProperty(document, "fonts", { value: new EventTarget() });
Reflect.defineProperty(globalThis, "ResizeObserver", {
  value: class {
    observe(): void {
      return undefined;
    }
    disconnect(): void {
      return undefined;
    }
  },
});
Reflect.defineProperty(Element.prototype, "animate", { value: () => undefined });
Reflect.defineProperty(window, "matchMedia", {
  configurable: true,
  writable: true,
  value: () => ({ matches: false }),
});
