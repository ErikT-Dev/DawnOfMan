import type { Page, Request } from "@playwright/test";
import type { WorkerRequest } from "./WorkerRequest";

const WORKER_PATH_PREFIX = "/api/";
const CONNECTION_PATH = /\/connect$/u;
const ROOM_SOCKET_PATH = /^\/api\/rooms\//u;

type ReceivedFrame = { readonly isFromRoom: boolean; readonly text: string };

function isWorkerRequest(url: string): boolean {
  const { pathname } = new URL(url);
  return pathname.startsWith(WORKER_PATH_PREFIX) && !CONNECTION_PATH.test(pathname);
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
  private readonly frames: ReceivedFrame[] = [];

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
      const isFromRoom = ROOM_SOCKET_PATH.test(new URL(socket.url()).pathname);
      this.sent.push({ kind: isFromRoom ? "connect_to_room" : "connect", sentAt: Date.now() });
      socket.on("framereceived", ({ payload }) => {
        this.frames.push({
          isFromRoom,
          text: typeof payload === "string" ? payload : payload.toString("utf8"),
        });
      });
    });
  }

  requests(): ReadonlyArray<WorkerRequest> {
    return [...this.sent];
  }

  roomMessages(): ReadonlyArray<string> {
    return this.frames.filter(({ isFromRoom }) => isFromRoom).map(({ text }) => text);
  }

  siteMessages(): ReadonlyArray<string> {
    return this.frames.filter(({ isFromRoom }) => !isFromRoom).map(({ text }) => text);
  }

  async receivedMessages(): Promise<ReadonlyArray<string>> {
    return [...(await Promise.all(this.replies)), ...this.frames.map(({ text }) => text)];
  }
}
