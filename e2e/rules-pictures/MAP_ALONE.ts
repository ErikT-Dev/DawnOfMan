export const MAP_ALONE = `
  [class*="mapRoom"] { inset: 0 !important; }
  body.picture *:not(:has(canvas)):not(canvas):not(.name) { visibility: hidden !important; }
  .name {
    position: fixed;
    translate: -50% -50%;
    white-space: nowrap;
    font: 400 1px "Painted Hand";
    color: #f7e3b5;
    text-shadow: 0 0 0.2em #000, 0 0 0.2em #000, 0 0.04em 0.12em #000;
  }
`;
