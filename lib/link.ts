/** target/rel for links that leave the site - mailto and internal paths stay put */
export function externalProps(href: string) {
  return href.startsWith("http")
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {};
}

/** An app's short name: the subdomain it lives on, which is also its path (/<app>), its public/<app> folder and its waitlists' name. */
export function appSlug(url: string) {
  return new URL(url).hostname.split(".")[0];
}
