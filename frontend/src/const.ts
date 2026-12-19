import type { BirdsNearbyCardConfig, Layout } from "./types";

/** Replaced at build time with the integration's version in manifest.json. */
declare const __CARD_VERSION__: string;

export const CARD_VERSION = __CARD_VERSION__;

/** The integration whose areas the card shows. */
export const PLATFORM = "birds_nearby";

/** An area's sensors the card reads, by their translation key in the integration. They are also the card's three lists. */
export const SENSORS = ["notable", "recent", "year_list"] as const;
export type SensorKey = (typeof SENSORS)[number];

/** Each list's icon on its segment. */
export const SENSOR_ICONS: Record<SensorKey, string> = {
    notable: "mdi:star-outline",
    recent: "mdi:clock-outline",
    year_list: "mdi:format-list-numbered",
};

/** The IUCN Red List categories above Near Threatened, which get a badge. */
export const THREATENED = ["VU", "EN", "CR", "EW", "EX"];

/** The card's icon before its title and on the line, unless the configuration has another or an empty one for none. */
export const DEFAULT_ICON = "mdi:bird";

export function iconOf({ icon }: Pick<BirdsNearbyCardConfig, "icon">): string {
    return (icon ?? DEFAULT_ICON).trim();
}

export const LAYOUTS: readonly Layout[] = ["full", "line"];

/** The list's greatest height in rows while the card follows its content: five sightings. */
export const DEFAULT_LIST_ROWS = 5;

/** The fewest rows the full card can be held to: the header, the segments and one sighting. */
export const LIST_MIN_ROWS = 3;
