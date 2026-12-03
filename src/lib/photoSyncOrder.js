/** A stable ordering for new photos and legacy photos without a creation time. */
export function photoSyncOrder(photo) {
  const time = Date.parse(photo.createdAt || '') || Date.parse(photo.date || '') || 0;
  return new Date(time).toISOString() + '/' + photo.id;
}
