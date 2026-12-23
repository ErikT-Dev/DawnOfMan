import * as v from "valibot";

type ContactFetch = (url: string) => Promise<{ readonly json: () => Promise<unknown> }>;

const CONTACT_ADDRESS_URL = "/api/contact-address";

const CONTACT_SCHEMA = v.object({ address: v.string() });

export async function readContactAddress(fetchContact: ContactFetch): Promise<string | null> {
  try {
    const answer = await fetchContact(CONTACT_ADDRESS_URL);
    return v.parse(CONTACT_SCHEMA, await answer.json()).address;
  } catch {
    return null;
  }
}
