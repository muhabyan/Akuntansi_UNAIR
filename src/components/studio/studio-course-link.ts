export function studioCourseHref(href: string) {
  const url = new URL(href, 'https://akuntansihub.invalid');
  url.searchParams.set('ruang', 'studio');
  return url.pathname + url.search + url.hash;
}

export function isStudioCourseContext(search: string) {
  return import.meta.env.DEV && new URLSearchParams(search).get('ruang') === 'studio';
}

export function keepStudioCourseContext(href: string) {
  return isStudioCourseContext(window.location.search) ? studioCourseHref(href) : href;
}
