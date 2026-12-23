import { characterCount } from "./characterCount";

const LONGEST_EMAIL = 254;
const SPACE = /\s/u;

export function isValidEmail(email: string): boolean {
  const [name = "", domain = "", ...rest] = email.split("@");
  const isDotInside = domain.slice(1, -1).includes(".");
  return (
    characterCount(email) <= LONGEST_EMAIL &&
    !SPACE.test(email) &&
    rest.length === 0 &&
    name !== "" &&
    isDotInside
  );
}
