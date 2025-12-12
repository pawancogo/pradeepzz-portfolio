/**
 * Shared Constants
 */

export const INITIAL_SECTIONS: readonly string[] = ['meta', 'profile', 'contacts'];

/**
 * Normalize section name for storage (handles biodata/bio_data variations)
 */
export function normalizeSectionNameForStorage(sectionName: string): string {
  const normalized = sectionName.toLowerCase().trim();
  // Handle biodata variations - normalize to 'biodata' for consistency
  if (normalized === 'bio_data' || normalized === 'bio-data' || normalized === 'biodata') {
    return 'biodata';
  }
  // Handle experience/experiences variations
  if (normalized === 'experience' || normalized === 'experiences') {
    return 'experiences';
  }
  return normalized;
}

