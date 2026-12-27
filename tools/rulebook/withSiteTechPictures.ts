export function withSiteTechPictures(page: string): string {
  return page.replaceAll('src="tech-pictures/', 'src="/tech-pictures/');
}
