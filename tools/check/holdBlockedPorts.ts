import { createServer, type Server } from "node:net";
import { BLOCKED_PORTS } from "./BLOCKED_PORTS.ts";

const HOST = "127.0.0.1";

function hold(port: number): Promise<Server | null> {
  return new Promise((resolve) => {
    const server = createServer((connection) => {
      connection.destroy();
    });
    server.once("error", () => {
      resolve(null);
    });
    server.listen({ port, host: HOST, exclusive: true }, () => {
      server.unref();
      resolve(server);
    });
  });
}

export async function holdBlockedPorts(): Promise<() => Promise<void>> {
  const servers = await Promise.all(BLOCKED_PORTS.map(hold));
  const held = servers.filter((server) => server !== null);
  return async () => {
    await Promise.all(held.map((server) => new Promise((resolve) => server.close(resolve))));
  };
}
