export async function refreshRoom(env: Env, roomId: string): Promise<void> {
  try {
    await env.ROOMS.getByName(roomId).refresh();
  } catch (error) {
    console.error("A room was not told of its change.", error);
  }
}
