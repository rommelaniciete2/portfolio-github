const basePath =
  import.meta.env.BASE_URL === "/"
    ? ""
    : import.meta.env.BASE_URL.replace(/\/$/, "");

export function isExternalUrl(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export function withBase(path: string): string {
  if (isExternalUrl(path)) {
    return path;
  }

  if (path === "/") {
    return basePath ? `${basePath}/` : "/";
  }

  const normalized = `/${path.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  return basePath ? `${basePath}${normalized}` : normalized;
}

function normalizePath(path: string): string {
  const cleaned = path.replace(/\/+$/, "");
  return cleaned === "" ? "/" : cleaned;
}

export function stripBase(pathname: string): string {
  const stripped =
    basePath && pathname.startsWith(basePath)
      ? pathname.slice(basePath.length) || "/"
      : pathname;

  return normalizePath(stripped);
}

export function isActivePath(currentPathname: string, href: string): boolean {
  const current = stripBase(currentPathname);
  const target = normalizePath(href);

  if (target === "/") {
    return current === "/";
  }

  return current === target || current.startsWith(`${target}/`);
}
