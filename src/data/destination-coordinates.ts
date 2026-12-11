/**
 * Approximate park centre points (latitude, longitude) used to place pins on
 * the schematic destination map. Indicative only, not for navigation.
 */
export const destinationCoordinates: Record<string, { lat: number; lng: number }> = {
  "masai-mara": { lat: -1.49, lng: 35.14 },
  amboseli: { lat: -2.65, lng: 37.26 },
  tsavo: { lat: -3.0, lng: 38.45 },
  serengeti: { lat: -2.33, lng: 34.83 },
  ngorongoro: { lat: -3.2, lng: 35.49 },
  "lake-manyara": { lat: -3.6, lng: 35.82 },
  tarangire: { lat: -3.85, lng: 36.0 },
  zanzibar: { lat: -6.16, lng: 39.2 },
};
