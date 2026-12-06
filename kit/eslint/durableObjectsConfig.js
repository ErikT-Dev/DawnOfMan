export function durableObjectsConfig() {
  return [
    {
      files: ["src/server/**/*.ts"],
      rules: {
        "no-restricted-globals": ["error", "setInterval"],
        "no-restricted-syntax": [
          "error",
          {
            selector: "CallExpression[callee.property.name='accept']",
            message: "Use ctx.acceptWebSocket() (WebSocket Hibernation API), never ws.accept().",
          },
        ],
      },
    },
  ];
}
