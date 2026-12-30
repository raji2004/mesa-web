import { parseAsInteger, parseAsString } from 'nuqs';

/** Every piece of state kept in the URL, so pages and links agree on it. */
export const searchParams = {
  q: parseAsString.withDefault(''),
  category: parseAsString.withDefault(''),
  week: parseAsInteger.withDefault(0),
  day: parseAsInteger,
  draft: parseAsString,
  tab: parseAsString.withDefault('recipes'),
  pantry: parseAsString,
};
