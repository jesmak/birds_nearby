import type { LovelaceCardConfig } from "./hass";
import type { SizeConfig } from "./list-size";

/** The whole card with its three lists, or a single row of what is newest. */
export type Layout = "full" | "line";

export interface BirdsNearbyCardConfig extends LovelaceCardConfig, SizeConfig {
    /** The area's device, from the Birds Nearby integration. Empty until chosen. */
    device: string;
    layout?: Layout;
    /** Replaces the card's title. A title of only spaces is none. */
    title?: string;
    /** The icon in a disc before the title and on the line. Left out, a bird. Empty is none. */
    icon?: string;
    /** Whether the icon is in the warning colour while there are notable sightings. On unless set to false. */
    icon_color?: boolean;
    /** Hides the list's scrollbar, leaving its fading edges. */
    hide_scrollbar?: boolean;
    /** Whether the year list opens with its newest month open. On unless set to false. */
    open_latest_month?: boolean;
}

/** A sighting as the integration's notable and recent sensors give it. */
export interface Sighting {
    species_code: string;
    name: string;
    scientific_name: string;
    /** Null when the observer only noted the species as present. */
    count: number | null;
    /** The observation's own local time, without a zone: "2026-10-29T08:06", or midnight when it had no time. */
    observed: string;
    /** Null for a personal location, whose name is never shown. */
    location: string | null;
    distance_km: number;
    /** Null at the area's centre. */
    direction: string | null;
    iucn_status: string | null;
    url: string;
    picture?: string;
    picture_credit?: string;
    /** Only a notable sighting: how many checklists reported the species in 30 days, and whether eBird has reviewed it. */
    reports?: number;
    reviewed?: boolean;
}

/** A species on the year list. `first_seen` is null for a species already seen when the integration was set up. */
export interface YearSpecies {
    species_code: string;
    name: string;
    /** Empty until eBird's taxonomy has been asked for a code not yet seen in a sighting. */
    scientific_name: string;
    first_seen: string | null;
    last_year: string | null;
    picture?: string;
    picture_credit?: string;
}
