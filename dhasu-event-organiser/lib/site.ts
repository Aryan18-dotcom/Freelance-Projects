export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://dhasueventorganiser.example").replace(/\/+$/, "");

export function absoluteUrl(path = "") {
  return new URL(path.replace(/^\/+/, ""), `${siteUrl}/`).toString();
}
