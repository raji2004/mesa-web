/** The list with `item` added, or removed if it was already there. */
export const toggle = <T>(list: T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

/** A server count adjusted for a toggle the server's answer does not include yet. */
export const adjustedCount = (count: number, on: boolean, was?: boolean) =>
  count + Number(on) - Number(!!was);
