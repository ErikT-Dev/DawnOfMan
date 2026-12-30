import { PAGE_PICTURES } from "./PAGE_PICTURES.ts";

export function withSitePictures(page: string): string {
  return PAGE_PICTURES.reduce(
    (current, picture) => current.replaceAll(`"${picture}"`, `"/${picture}"`),
    page.replaceAll('src="tech-pictures/', 'src="/tech-pictures/'),
  );
}
