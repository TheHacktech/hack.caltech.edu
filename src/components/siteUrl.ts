// The directory versions of these pages sit one level below the site's images.
// Keep URLs relative to the page so archives can replay each asset as its own type.
const inPageDirectory = /\/(?:live|organizer-interest)\/(?:index\.html)?$/.test(window.location.pathname);
const siteRoot = inPageDirectory ? '../' : './';

export function siteUrl(path = '') {
  return siteRoot + path;
}
