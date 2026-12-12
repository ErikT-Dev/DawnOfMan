import type { Page, Request } from "@playwright/test";
import type { WorkerRequest } from "./WorkerRequest";

const WORKER_PATH_PREFIX = "/api/";
const ROOM_CONNECTION_PATH = /\/connect$/u;

function isWorkerRequest(url: string): boolean {
  const { pathname } = new URL(url);
  return pathname.startsWith(WORKER_PATH_PREFIX) && !ROOM_CONNECTION_PATH.test(pathname);
}

function intentTypeOf(request: Request): string {
  const body: unknown = request.postDataJSON();
  const type: unknown =
    typeof body === "object" && body !== null ? Reflect.get(body, "type") : null;
  return typeof type === "string" ? type : "unreadable";
}

export class WorkerTraffic {
  private readonly sent: WorkerRequest[] = [];
  private readonly replies: Array<Promise<string>> = [];
  private readonly frames: string[] = [];

  constructor(page: Page) {
    page.on("request", (request) => {
      if (isWorkerRequest(request.url())) {
        this.sent.push({ kind: intentTypeOf(request), sentAt: Date.now() });
      }
    });
    page.on("response", (response) => {
      if (isWorkerRequest(response.url())) {
        this.replies.push(response.text().catch(() => ""));
      }
    });
    page.on("websocket", (socket) => {
      this.sent.push({ kind: "connect", sentAt: Date.now() });
      socket.on("framereceived", ({ payload }) => {
        this.frames.push(typeof payload === "string" ? payload : payload.toString("utf8"));
      });
    });
  }

  requests(): ReadonlyArray<WorkerRequest> {
    return [...this.sent];
  }

  roomMessages(): ReadonlyArray<string> {
    return [...this.frames];
  }

  async receivedMessages(): Promise<ReadonlyArray<string>> {
    return [...(await Promise.all(this.replies)), ...this.frames];
  }
}
