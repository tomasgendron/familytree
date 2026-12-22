export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\//, "")}`;
}

export function portraitSrc(file: string): string {
  return publicAsset(`portraits/${file}`);
}
