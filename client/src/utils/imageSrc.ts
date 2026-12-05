const IMAGE_FILE = /^[\w./~-]+\.(png|jpe?g|gif|webp|svg|avif)$/i

/** Returns a src the browser can request, or null when the value is empty or not an image URL. */
export function usableImageSrc(src: string | null | undefined): string | null {
  const value = src?.trim() ?? ""
  if (!value || /\s/.test(value)) return null
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("/") ||
    value.startsWith("data:image/") ||
    IMAGE_FILE.test(value)
  ) {
    return value
  }
  return null
}
