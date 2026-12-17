/**
 * Converts Google Drive sharing URLs into direct viewable image URLs.
 * Supports:
 * - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=download
 * - Raw FILE_IDs (20+ alphanumeric/dash/underscore chars)
 */
export function normalizeDriveImageUrl(rawUrl: string | undefined | null): string {
  if (!rawUrl) {
    return '';
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }

  // Match /file/d/<ID>/...
  const filePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/i);
  if (filePathMatch?.[1]) {
    return `https://drive.google.com/uc?export=view&id=${filePathMatch[1]}`;
  }

  // Match ?id=<ID> or &id=<ID> on drive.google.com URLs
  if (/drive\.google\.com/i.test(trimmed)) {
    const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{10,})/i);
    if (queryIdMatch?.[1]) {
      return `https://drive.google.com/uc?export=view&id=${queryIdMatch[1]}`;
    }
  }

  // Match bare Google Drive file ID if user pasted only the ID
  if (/^[a-zA-Z0-9_-]{24,}$/.test(trimmed) && !trimmed.includes('/') && !trimmed.includes('.')) {
    return `https://drive.google.com/uc?export=view&id=${trimmed}`;
  }

  return trimmed;
}

/**
 * Splits a comma- or pipe-delimited string list of image URLs and normalizes each.
 */
export function parseImageList(
  primaryImage: string | undefined,
  extraImages: string | string[] | undefined,
): string[] {
  const candidates: string[] = [];

  if (primaryImage) {
    candidates.push(normalizeDriveImageUrl(primaryImage));
  }

  if (Array.isArray(extraImages)) {
    for (const img of extraImages) {
      const normalized = normalizeDriveImageUrl(String(img));
      if (normalized) candidates.push(normalized);
    }
  } else if (typeof extraImages === 'string' && extraImages.trim()) {
    const parts = extraImages.split(/[\n,|]+/);
    for (const part of parts) {
      const normalized = normalizeDriveImageUrl(part);
      if (normalized) candidates.push(normalized);
    }
  }

  return Array.from(new Set(candidates.filter(Boolean)));
}
