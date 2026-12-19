/** What the card reads from an area: its sensors, found through the device, and how a sighting is written out. */
import { PLATFORM, SENSORS, THREATENED } from "./const";
import type { SensorKey } from "./const";
import type { HomeAssistant } from "./hass";
import type { Sighting, YearSpecies } from "./types";

/** A formatter is slow to make and a long list needs hundreds of texts from a few of them, so each kind is made once. */
const made = new Map<string, Intl.NumberFormat | Intl.DateTimeFormat>();

function dateFormat(language: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
    const key = `${language}|${Object.entries(options).join("|")}`;
    const format = (made.get(key) as Intl.DateTimeFormat | undefined) ?? new Intl.DateTimeFormat(language, options);
    made.set(key, format);
    return format;
}

/** The areas there are, for the card's first configuration. */
export function areaDevices(hass: HomeAssistant): string[] {
    const devices = Object.values(hass.entities ?? {})
        .filter((entry) => entry?.platform === PLATFORM && entry.translation_key === "notable" && entry.device_id)
        .map((entry) => entry?.device_id as string);
    return [...new Set(devices)];
}

type AreaSensors = Partial<Record<SensorKey, string>>;

const sensorsByRegistry = new WeakMap<object, Map<string, AreaSensors>>();

/**
 * The area's sensors by what they are. A sensor the area doesn't have is left out. They are looked up again only when the
 * entity registry changes, not at every state change.
 */
export function areaSensors(hass: HomeAssistant, device: string): AreaSensors {
    const registry = hass.entities;
    if (!registry) {
        return {};
    }
    let byDevice = sensorsByRegistry.get(registry);
    if (!byDevice) {
        byDevice = new Map();
        sensorsByRegistry.set(registry, byDevice);
    }
    let found = byDevice.get(device);
    if (!found) {
        found = findSensors(hass, device);
        byDevice.set(device, found);
    }
    return found;
}

function findSensors(hass: HomeAssistant, device: string): AreaSensors {
    const found: AreaSensors = {};
    for (const entry of Object.values(hass.entities ?? {})) {
        const key = entry?.translation_key as SensorKey | undefined;
        if (entry && entry.device_id === device && entry.platform === PLATFORM && key && SENSORS.includes(key)) {
            found[key] = entry.entity_id;
        }
    }
    return found;
}

/** A list attribute of a sensor, or none while the sensor has no state worth reading. */
export function listOf<T>(hass: HomeAssistant, entityId: string | undefined, attribute: string): T[] | undefined {
    const entity = entityId ? hass.states[entityId] : undefined;
    if (!entity || entity.state === "unavailable" || entity.state === "unknown") {
        return undefined;
    }
    const value = entity.attributes[attribute];
    return Array.isArray(value) ? (value as T[]) : [];
}

/** A sensor's count, the number on its tab. */
export function countOf(hass: HomeAssistant, entityId: string | undefined): number | null {
    const value = Number.parseInt(entityId ? (hass.states[entityId]?.state ?? "") : "", 10);
    return Number.isFinite(value) ? value : null;
}

export function threatened(sighting: Sighting): boolean {
    return !!sighting.iucn_status && THREATENED.includes(sighting.iucn_status);
}

/** The year list's species first seen since the installation, the newest first, and apart those seen before it. */
export function yearSpecies(species: YearSpecies[]): { dated: YearSpecies[]; before: YearSpecies[] } {
    return {
        dated: species.filter((item) => item.first_seen).sort((a, b) => b.first_seen!.localeCompare(a.first_seen!)),
        before: species.filter((item) => !item.first_seen),
    };
}

/** A month of the year list: the species first seen in it, newest first, keyed by its year and month ("2026-12"). */
export interface YearMonth {
    key: string;
    species: YearSpecies[];
}

/** The year list's dated species by the month each was first seen, the newest month first. */
export function yearMonths(dated: YearSpecies[]): YearMonth[] {
    const months = new Map<string, YearSpecies[]>();
    for (const item of dated) {
        const key = item.first_seen!.slice(0, 7);
        months.set(key, [...(months.get(key) ?? []), item]);
    }
    return [...months.entries()].sort(([a], [b]) => b.localeCompare(a)).map(([key, species]) => ({ key, species }));
}

/** A month's name in the viewer's language, "joulukuu" for "2026-12". */
export function monthName(key: string, language: string): string {
    const [year, month] = key.split("-").map(Number);
    return dateFormat(language, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(year, month - 1, 1)));
}

/** What the card's line shows: the newest notable sighting, else the species most lately first seen this year. */
export type Newest = { kind: "notable"; sighting: Sighting } | { kind: "first"; species: YearSpecies };

export function newestOf(notable: Sighting[] | undefined, year: YearSpecies[] | undefined): Newest | undefined {
    const sighting = [...(notable ?? [])].sort((a, b) => b.observed.localeCompare(a.observed))[0];
    if (sighting) {
        return { kind: "notable", sighting };
    }
    const species = yearSpecies(year ?? []).dated[0];
    return species ? { kind: "first", species } : undefined;
}

/** The viewer's language and Home Assistant's number format setting, from the user's profile. */
export interface NumberFormat {
    language: string;
    /** "language", "system", "comma_decimal", "decimal_comma", "space_comma", "quote_decimal" or "none". */
    number_format?: string;
}

/**
 * The locales the number format setting asks for, as Home Assistant's own frontend reads it: `numberFormatToLocale`, except
 * none, which `formatNumberToParts` writes in en-US without grouping.
 */
function numberLocale(format: NumberFormat): string | string[] | undefined {
    switch (format.number_format) {
        case "comma_decimal":
            return ["en-US", "en"];
        case "decimal_comma":
            return ["de", "es", "it"];
        case "space_comma":
            return ["fr", "sv", "cs"];
        case "quote_decimal":
            return ["de-CH"];
        case "none":
            return "en-US";
        case "system":
            return undefined;
        default:
            return format.language;
    }
}

export function formatNumber(value: number, format: NumberFormat, fractions = 0): string {
    const key = `${format.language}|${format.number_format}|${fractions}`;
    const known =
        (made.get(key) as Intl.NumberFormat | undefined) ??
        new Intl.NumberFormat(numberLocale(format), {
            maximumFractionDigits: fractions,
            ...(format.number_format === "none" ? { useGrouping: false } : {}),
        });
    made.set(key, known);
    return known.format(value);
}

/** Where it was: a hotspot's name, then the distance and direction from the area's centre. A personal location shows only the latter. */
export function placeOf(sighting: Sighting, format: NumberFormat): string {
    const distance = `${formatNumber(sighting.distance_km, format, 1)} km${sighting.direction ? ` ${sighting.direction}` : ""}`;
    return sighting.location ? `${sighting.location}, ${distance}` : distance;
}

/**
 * A date of the observation's own, "2026-10-29" or the date part of "2026-10-29T08:06", as a short day and month in the
 * viewer's language. Read as text, as eBird's times are the observation's local time without a zone.
 */
export function formatDay(value: string, language: string, today: string): string {
    const [year, month, day] = value.slice(0, 10).split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    const sameYear = value.slice(0, 4) === today.slice(0, 4);
    return dateFormat(language, {
        day: "numeric",
        month: "numeric",
        ...(sameYear ? {} : { year: "numeric" }),
        timeZone: "UTC",
    }).format(date);
}

/** The observation's clock time, or null when the observer gave none (eBird's date-only records arrive as midnight). */
export function formatClock(value: string, language: string): string | null {
    const time = value.slice(11, 16);
    if (!time || time === "00:00") {
        return null;
    }
    const [hours, minutes] = time.split(":").map(Number);
    return dateFormat(language, { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
        new Date(Date.UTC(2000, 0, 1, hours, minutes)),
    );
}

/** Today in the viewer's own zone, "2026-10-30": whether a date needs its year, and when the day has changed. */
export function localToday(now: Date = new Date()): string {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
