/** Los anchos que el backend genera al subir la foto (WebP). */
export const ANCHOS = [640, 1280, 2000] as const;

/**
 * Le pide al storage la variante de ese ancho. Si el original no vive en
 * nuestro bucket (URL externa cargada a mano), se devuelve tal cual: el
 * parámetro no le haría nada.
 *
 * Sin `?w=` el storage devuelve el original tal como salió del celular
 * (3-5 MB); la variante de 640px pesa decenas de KB.
 */
export function anchoDe(url: string, w: number): string {
  if (!url.includes('/api/storage/')) return url;
  return `${url}${url.includes('?') ? '&' : '?'}w=${w}`;
}

/** `srcSet` con las tres variantes, para que el navegador elija según `sizes`. */
export function srcSetDe(url: string): string {
  return ANCHOS.map((w) => `${anchoDe(url, w)} ${w}w`).join(', ');
}
