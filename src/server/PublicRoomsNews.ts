import { refreshPublicRooms } from "./refreshPublicRooms";
import type { StoredRoom } from "./StoredRoom";

function publicListingOf(room: StoredRoom | null): string {
  return room === null || room.askedAt !== null
    ? "not listed"
    : JSON.stringify([room.size, room.players]);
}

export class PublicRoomsNews {
  private latestListing: string | null = null;

  constructor(private readonly env: Env) {}

  async tell(room: StoredRoom | null): Promise<void> {
    const listing = publicListingOf(room);
    if (room?.isPublic === false || listing === this.latestListing) {
      return;
    }
    this.latestListing = listing;
    await refreshPublicRooms(this.env);
  }
}
