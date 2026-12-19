import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../src/birds-nearby-card";
import type { BirdsNearbyCard } from "../src/birds-nearby-card";
import { BirdsNearbyCardEditor } from "../src/editor";
import type { HomeAssistant } from "../src/hass";
import type { BirdsNearbyCardConfig, YearSpecies } from "../src/types";
import { AREA, RECENT, SENSOR_IDS, YEAR, hass, sighting } from "./fixtures";
import type { Lists } from "./fixtures";

// The viewer's clock: the morning after the newest sighting but one.
const NOW = new Date(2026, 9, 30, 9, 0);

async function card(state: HomeAssistant, config: Partial<BirdsNearbyCardConfig> = {}, layout?: string): Promise<BirdsNearbyCard> {
    const element = document.createElement("birds-nearby-card");
    element.setConfig({ type: "custom:birds-nearby-card", device: AREA, ...config } as BirdsNearbyCardConfig);
    element.hass = state;
    element.layout = layout;
    document.body.append(element);
    await element.updateComplete;
    return element;
}

function text(element: Element | null | undefined): string {
    return (element?.textContent ?? "").replace(/\s+/g, " ").trim();
}

const root = (element: BirdsNearbyCard) => element.shadowRoot!;
/** Each list's segment, in the order they are in. */
const SEGMENT = { notable: ".look-segment:nth-child(1)", recent: ".look-segment:nth-child(2)", year_list: ".look-segment:nth-child(3)" };
const iconOn = (element: BirdsNearbyCard) => root(element).querySelector(".look-disc ha-icon")?.getAttribute("icon") ?? undefined;
const haCard = (element: BirdsNearbyCard) => root(element).querySelector<HTMLElement>("ha-card")!;

/** Each row's name with the words of its badges, as a reader of the card sees them. */
function rows(element: BirdsNearbyCard): string[] {
    return [...root(element).querySelectorAll(".row")].map((row) =>
        [row.querySelector(".name-text"), ...row.querySelectorAll(".badge-word, .badge.threatened")].map(text).join(" "),
    );
}

async function click(element: BirdsNearbyCard, selector: string, index = 0): Promise<void> {
    (root(element).querySelectorAll<HTMLElement>(selector)[index] as HTMLElement).click();
    await element.updateComplete;
}

function inside(element: BirdsNearbyCard) {
    return element as unknown as { fillRows(card: HTMLElement): void };
}

describe("birds-nearby-card", () => {
    beforeEach(() => {
        vi.useFakeTimers({ now: NOW, toFake: ["Date"] });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("follows its size again after a move that also hands it a new hass", async () => {
        const observed: Element[] = [];
        vi.stubGlobal(
            "ResizeObserver",
            class {
                observe = (element: Element) => observed.push(element);
                unobserve = () => undefined;
                disconnect = () => observed.splice(0);
            },
        );
        const element = await card(hass());
        vi.unstubAllGlobals();
        const shown = element.shadowRoot!.querySelector("ha-card");
        expect(observed).toContain(shown);
        element.remove();
        expect(observed).toHaveLength(0);
        document.body.append(element);
        element.hass = { ...element.hass! };
        await element.updateComplete;
        expect(observed).toContain(shown);
    });

    it("shows the title, the area and the three lists with their counts as segments", async () => {
        const element = await card(hass());
        expect(text(root(element).querySelector(".look-title"))).toBe("Lintuhavainnot");
        expect(text(root(element).querySelector(".area.beside"))).toBe("Esimerkkilä");
        expect(text(root(element).querySelector(".area.under"))).toBe("Esimerkkilä");
        expect([...root(element).querySelectorAll(".look-segment")].map((segment) => segment.getAttribute("aria-label"))).toEqual([
            "Huomionarvoiset 1",
            "Viimeaikaiset 3",
            "Vuosilista 4",
        ]);
    });

    it("puts the notable count in the warning colour while there are notable sightings", async () => {
        expect(
            root(await card(hass()))
                .querySelector(`${SEGMENT.notable} b`)
                ?.classList.contains("look-warns"),
        ).toBe(true);
        document.body.innerHTML = "";
        expect(root(await card(hass({ notable: [] }))).querySelector(".look-warns")).toBeNull();
    });

    it("puts an icon in a disc before the title, and has no header without a title or an icon", async () => {
        expect(iconOn(await card(hass()))).toBe("mdi:bird");
        expect(iconOn(await card(hass(), { icon: "mdi:binoculars", title: " " }))).toBe("mdi:binoculars");
        const titled = await card(hass(), { icon: "" });
        expect(root(titled).querySelector(".look-title")).not.toBeNull();
        expect(iconOn(titled)).toBeUndefined();
        const bare = await card(hass(), { title: " ", icon: "" });
        expect(root(bare).querySelector(".head")).toBeNull();
        expect(root(bare).querySelector(".look-segments")).not.toBeNull();
    });

    it.each(["full", "line"] as const)(
        "colours the icon of the %s card while there are notable sightings, unless told not to",
        async (layout) => {
            const warns = async (lists: Lists, config = {}) =>
                root(await card(hass(lists), { layout, ...config }))
                    .querySelector(".look-disc")!
                    .classList.contains("warns");
            expect(await warns({})).toBe(true);
            expect(await warns({ notable: [] })).toBe(false);
            expect(await warns({}, { icon_color: false })).toBe(false);
        },
    );

    it("opens on the notable sightings when there are any, otherwise on the recent ones", async () => {
        const chosen = async (lists: Lists = {}) =>
            text(root(await card(hass(lists))).querySelector(".look-segment.on .look-segment-name"));
        expect(await chosen()).toBe("Huomionarvoiset");
        document.body.innerHTML = "";
        expect(await chosen({ notable: [] })).toBe("Viimeaikaiset");
    });

    it("writes a notable sighting with its badges, count and time", async () => {
        const row = root(await card(hass())).querySelector(".row")!;
        expect(text(row.querySelector(".name-text"))).toBe("arosuohaukka");
        expect(text(row.querySelector(".badge.unreviewed .badge-word"))).toBe("tarkastamaton");
        expect(row.querySelector(".badge.unreviewed")?.getAttribute("title")).toBe("tarkastamaton");
        expect(text(row.querySelector(".scientific"))).toBe("Circus macrourus");
        expect(text(row.querySelector(".place"))).toBe("Esimerkkilahti, 3,2 km koilliseen");
        expect(text(row.querySelector(".side"))).toBe("1 yks. 29.10. 14.05");
    });

    it("marks a recent species that is also notable, and a threatened one", async () => {
        const element = await card(hass());
        await click(element, SEGMENT.recent);
        expect(rows(element)).toEqual(["mustarastas", "arosuohaukka huomionarvoinen", "haahka EN"]);
    });

    it("shows a count left empty as present, a personal location by its distance, and the bird for a missing picture", async () => {
        const element = await card(hass());
        await click(element, SEGMENT.recent);
        const row = root(element).querySelectorAll(".row")[2];
        expect(text(row.querySelector(".place"))).toBe("12,5 km etelään");
        expect(text(row.querySelector(".side"))).toBe("läsnä 20.10.");
        expect(row.querySelector(".thumbnail.none ha-icon")?.getAttribute("icon")).toBe("mdi:bird");
    });

    // eBird's times are the area's own, and the card knows no zone for the area, so it never says today or yesterday.
    it("shows a sighting's day with its time, today's too, and the day alone without a time", async () => {
        const element = await card(hass());
        await click(element, SEGMENT.recent);
        expect([...root(element).querySelectorAll(".row .when")].map(text)).toEqual(["30.10. 8.15", "29.10. 14.05", "20.10."]);
        expect(root(element).querySelectorAll(".row .when .clock")).toHaveLength(2);
    });

    it("writes the year on a date of an earlier year from the moment it is one", async () => {
        vi.setSystemTime(new Date(2026, 11, 31, 23, 50));
        const state = hass({ notable: [], recent: [sighting({ observed: "2026-12-31T21:00" })] });
        const element = await card(state);
        expect(text(root(element).querySelector(".row .when"))).toBe("31.12. 21.00");
        vi.setSystemTime(new Date(2027, 0, 1, 0, 10));
        // Something else in the house changes after midnight, which hands the card a new hass.
        element.hass = { ...state, states: { ...state.states } };
        await element.updateComplete;
        expect(text(root(element).querySelector(".row .when"))).toBe("31.12.2026 21.00");
    });

    it("opens a sighting to its picture, credit, reports and eBird page, and shuts it again", async () => {
        const element = await card(hass());
        await click(element, ".row");
        const fold = root(element).querySelector(".row + .fold")!;
        expect(fold.classList.contains("open")).toBe(true);
        expect(fold.hasAttribute("inert")).toBe(false);
        const detail = fold.querySelector(".detail")!;
        expect(detail.querySelector("img.picture")?.getAttribute("src")).toBe("https://upload.wikimedia.org/palhar1.jpg");
        expect(text(detail.querySelector(".credit"))).toBe("A. Kuvaaja, CC BY 4.0");
        expect(text(detail.querySelector(".links"))).toBe("3 havaintoerää 30 päivässä Laji eBirdissä");
        expect(detail.querySelector("a")?.getAttribute("href")).toBe("https://ebird.org/species/palhar1");
        expect(root(element).querySelector(".row")?.getAttribute("aria-expanded")).toBe("true");
        await click(element, ".row");
        // Its detail stays drawn so it can slide shut, out of reach while shut.
        expect(fold.classList.contains("open")).toBe(false);
        expect(fold.hasAttribute("inert")).toBe(true);
        expect(root(element).querySelector(".row")?.getAttribute("aria-expanded")).toBe("false");
    });

    it("draws no detail for a sighting not yet opened", async () => {
        expect(root(await card(hass())).querySelector(".detail")).toBeNull();
    });

    it("says so when an opened sighting has no picture", async () => {
        const element = await card(hass());
        await click(element, SEGMENT.recent);
        await click(element, ".row", 2);
        expect(text(root(element).querySelector(".detail .credit"))).toBe("Kuvaa ei löytynyt");
    });

    it("forgets an opened sighting when another list is chosen", async () => {
        const element = await card(hass());
        await click(element, ".row");
        await click(element, SEGMENT.recent);
        await click(element, SEGMENT.notable);
        expect(root(element).querySelector(".row")?.getAttribute("aria-expanded")).toBe("false");
        expect(root(element).querySelector(".detail")).toBeNull();
    });

    it("forgets an opened sighting when the card is given another area", async () => {
        const element = await card(hass());
        await click(element, ".row");
        element.setConfig({ type: "custom:birds-nearby-card", device: "area0002" });
        await element.updateComplete;
        element.setConfig({ type: "custom:birds-nearby-card", device: AREA });
        await element.updateComplete;
        expect(root(element).querySelector(".row")?.getAttribute("aria-expanded")).toBe("false");
    });

    it("says no sightings in the last day when the recent sightings cover one day", async () => {
        const state = hass({ recent: [] });
        const recent = state.states[SENSOR_IDS.recent]!;
        const element = await card({
            ...state,
            states: { ...state.states, [SENSOR_IDS.recent]: { ...recent, attributes: { ...recent.attributes, days: 1 } } },
        });
        await click(element, SEGMENT.recent);
        expect(text(root(element).querySelector(".list .look-message"))).toBe("Ei havaintoja vuorokauteen");
    });

    it("lets the scrollbar's thumb back when it leaves the page in the middle of a slide", async () => {
        const element = await card(hass());
        await click(element, ".row");
        expect(haCard(element).classList.contains("look-sliding")).toBe(true);
        element.remove();
        document.body.append(element);
        await element.updateComplete;
        expect(haCard(element).classList.contains("look-sliding")).toBe(false);
    });

    describe("what gives way where it doesn't fit", () => {
        /** Lays a text out as cut short, its content 20 px wider than its box, or as fitting. */
        function laidOut(element: Element | null, cut: boolean): void {
            Object.defineProperty(element, "scrollWidth", { value: cut ? 120 : 100, configurable: true });
            Object.defineProperty(element, "clientWidth", { value: 100, configurable: true });
        }
        const fit = (element: BirdsNearbyCard) => (element as unknown as { fit(): void }).fit();

        it("moves the area's name under the title when it is cut beside it", async () => {
            const element = await card(hass());
            const head = root(element).querySelector(".head")!;
            fit(element);
            expect(head.classList.contains("area-under")).toBe(false);
            laidOut(head.querySelector(".area.beside"), true);
            fit(element);
            expect(head.classList.contains("area-under")).toBe(true);
        });

        it("leaves the times out of the whole list while any row's text is cut, and keeps them otherwise", async () => {
            const element = await card(hass());
            await click(element, SEGMENT.recent);
            const body = root(element).querySelector(".body")!;
            fit(element);
            expect(body.classList.contains("no-time")).toBe(false);
            laidOut(root(element).querySelectorAll(".row .place")[1], true);
            fit(element);
            expect(body.classList.contains("no-time")).toBe(true);
        });

        it("makes a badge whose word is cut a mark, and leaves the others as words", async () => {
            const element = await card(hass());
            await click(element, SEGMENT.recent);
            const [notable] = root(element).querySelectorAll(".badge.notable");
            laidOut(notable, true);
            fit(element);
            expect(notable.classList.contains("mark")).toBe(true);
            // A threatened species' category is short enough to stay as it is.
            laidOut(root(element).querySelector(".badge.threatened"), true);
            fit(element);
            expect(root(element).querySelector(".badge.threatened")?.classList.contains("mark")).toBe(false);
        });

        it("gets narrow under 400 px", async () => {
            const element = await card(hass());
            Object.defineProperty(haCard(element), "offsetWidth", { value: 399, configurable: true });
            (element as unknown as { measureSoon(): void }).measureSoon();
            await new Promise((resolve) => requestAnimationFrame(resolve));
            await element.updateComplete;
            expect(haCard(element).classList.contains("narrow")).toBe(true);
        });
    });

    describe("the year list", () => {
        const months: YearSpecies[] = [
            ...YEAR,
            {
                species_code: "eurrob1",
                name: "punarinta",
                scientific_name: "Erithacus rubecula",
                first_seen: "2026-09-02",
                last_year: null,
            },
            { species_code: "grtit1", name: "talitiainen", scientific_name: "Parus major", first_seen: "2026-11-01", last_year: null },
        ];

        it("puts the species in panels by the month each was first seen, newest first, those from before installation last", async () => {
            const element = await card(hass());
            await click(element, SEGMENT.year_list);
            const panels = [...root(element).querySelectorAll(".panel")];
            expect(panels.map((panel) => text(panel.querySelector(".panel-head")))).toEqual(["lokakuu 3", "Ennen asennusta 1"]);
            await click(element, ".panel-head", 1);
            expect(rows(element)).toEqual(["arosuohaukka", "varis", "haahka", "mustarastas"]);
            // A month has the date alone beside each species, and the panel before installation none.
            expect([...root(element).querySelectorAll(".row")].map((row) => text(row.querySelector(".side")))).toEqual([
                "29.10.",
                "29.10.",
                "20.10.",
                "",
            ]);
        });

        it("writes a species with its scientific name and last year's date, its own picture and nothing borrowed", async () => {
            const element = await card(hass());
            await click(element, SEGMENT.year_list);
            await click(element, ".panel-head", 1);
            const row = root(element).querySelectorAll(".row");
            expect(text(row[0].querySelector(".scientific"))).toBe("Circus macrourus");
            // A species whose scientific name isn't known yet has no empty line for it.
            expect(row[3].querySelector(".scientific")).toBeNull();
            expect(text(row[2].querySelector(".place"))).toBe("Viime vuonna 12.4.2025");
            expect(row[2].querySelector("img")?.getAttribute("src")).toBe("https://upload.wikimedia.org/comeid.jpg");
            // Not one borrowed from a sighting, which has one for palhar1.
            expect(row[0].querySelector("img")).toBeNull();
        });

        it("opens the newest month and leaves the others folded, with a few of their pictures beside the name", async () => {
            const element = await card(hass({ year: months }));
            await click(element, SEGMENT.year_list);
            const heads = [...root(element).querySelectorAll(".panel-head")];
            expect(heads.map((head) => text(head.querySelector(".panel-name")))).toEqual([
                "marraskuu",
                "lokakuu",
                "syyskuu",
                "Ennen asennusta",
            ]);
            expect(heads.map((head) => head.getAttribute("aria-expanded"))).toEqual(["true", "false", "false", "false"]);
            expect(heads[0].querySelector(".folded")).toBeNull();
            expect(heads[1].querySelectorAll(".folded .mini")).toHaveLength(3);
        });

        it("draws a month's species once it has been open, and keeps them while it slides shut", async () => {
            const element = await card(hass({ year: months }));
            await click(element, SEGMENT.year_list);
            const species = (index: number) => root(element).querySelectorAll(".panel")[index].querySelectorAll(".row").length;
            expect([species(0), species(1)]).toEqual([1, 0]);
            await click(element, ".panel-head", 1);
            await click(element, ".panel-head", 1);
            expect(species(1)).toBe(3);
        });

        it("leaves every month folded with open_latest_month off", async () => {
            const element = await card(hass({ year: months }), { open_latest_month: false });
            await click(element, SEGMENT.year_list);
            expect([...root(element).querySelectorAll(".panel-head")].map((head) => head.getAttribute("aria-expanded"))).toEqual([
                "false",
                "false",
                "false",
                "false",
            ]);
        });

        it("keeps a panel folded or opened by hand while the list is chosen again", async () => {
            const element = await card(hass({ year: months }));
            await click(element, SEGMENT.year_list);
            await click(element, ".panel-head", 0);
            await click(element, ".panel-head", 2);
            await click(element, SEGMENT.recent);
            await click(element, SEGMENT.year_list);
            expect([...root(element).querySelectorAll(".panel-head")].map((head) => head.getAttribute("aria-expanded"))).toEqual([
                "false",
                "false",
                "true",
                "false",
            ]);
        });

        it("forgets the panels opened or folded by hand when the newest month's setting changes", async () => {
            const element = await card(hass({ year: months }));
            await click(element, SEGMENT.year_list);
            await click(element, ".panel-head", 1);
            element.setConfig({ type: "custom:birds-nearby-card", device: AREA, open_latest_month: false });
            await element.updateComplete;
            expect([...root(element).querySelectorAll(".panel-head")].map((head) => head.getAttribute("aria-expanded"))).toEqual([
                "false",
                "false",
                "false",
                "false",
            ]);
        });

        it("opens a species to its picture and its page on eBird", async () => {
            const element = await card(hass());
            await click(element, SEGMENT.year_list);
            await click(element, ".row", 2);
            const detail = root(element).querySelector(".detail")!;
            expect(detail.querySelector(".picture")?.getAttribute("src")).toBe("https://upload.wikimedia.org/comeid.jpg");
            expect(text(detail.querySelector(".credit"))).toBe("A. Author, CC BY 4.0");
            expect(detail.querySelector("a")?.getAttribute("href")).toBe("https://ebird.org/species/comeid");
        });
    });

    it.each([
        ["notable", { notable: [] }, "Ei huomionarvoisia havaintoja 30 päivään"],
        ["recent", { recent: [] }, "Ei havaintoja 7 päivään"],
        ["year_list", { year: [] }, "Tämän vuoden listalla ei ole vielä lajeja"],
        ["notable", { notable: "unavailable" as const }, "Havainnot eivät ole juuri nyt saatavilla"],
        ["year_list", { year: "unavailable" as const }, "Havainnot eivät ole juuri nyt saatavilla"],
    ])("says why the %s list is empty", async (tab, lists, message) => {
        const element = await card(hass(lists));
        await click(element, SEGMENT[tab as keyof typeof SEGMENT]);
        expect(text(root(element).querySelector(".list .look-message"))).toBe(message);
    });

    it("shows a dash for a count it can't read", async () => {
        expect(
            root(await card(hass({ notable: "unavailable" })))
                .querySelector(SEGMENT.notable)
                ?.getAttribute("aria-label"),
        ).toBe("Huomionarvoiset –");
    });

    it.each([
        [{ device: undefined }, "Valitse alue kortin asetuksista"],
        [{ device: "gone0001" }, "Aluetta ei löydy"],
    ])("with %o says what is wrong, with only the configuration's own icon and title over it", async (config, message) => {
        for (const layout of ["full", "line"] as const) {
            const element = await card(hass(), { layout, ...config } as Partial<BirdsNearbyCardConfig>);
            expect(text(root(element).querySelector(".look-message"))).toBe(message);
            expect(root(element).querySelector(".look-title, .look-disc, .look-segments, .list")).toBeNull();
        }
        const own = await card(hass(), { ...config, title: "Linnut", icon: "mdi:binoculars" } as Partial<BirdsNearbyCardConfig>);
        expect(text(root(own).querySelector(".look-header"))).toBe("Linnut");
        expect(iconOn(own)).toBe("mdi:binoculars");
    });

    it("says so when a sensor isn't found, as a disabled one isn't, rather than blaming eBird", async () => {
        const state = hass();
        const entities = { ...state.entities };
        delete entities[SENSOR_IDS.year_list];
        const element = await card({ ...state, entities });
        expect(root(element).querySelector(SEGMENT.year_list)?.getAttribute("aria-label")).toBe("Vuosilista –");
        await click(element, SEGMENT.year_list);
        expect(text(root(element).querySelector(".list .look-message"))).toBe("Anturia ei löydy");
    });

    it("takes its title from the configuration", async () => {
        expect(text(root(await card(hass(), { title: "Linnut" })).querySelector(".look-title"))).toBe("Linnut");
    });

    it("redraws only for its own sensors", async () => {
        const state = hass();
        const element = await card(state);
        const render = vi.spyOn(element as unknown as { render(): unknown }, "render");
        const light = { entity_id: "light.kitchen", state: "on", last_changed: "", attributes: {} };
        element.hass = { ...state, states: { ...state.states, "light.kitchen": light } };
        await element.updateComplete;
        expect(render).not.toHaveBeenCalled();
        const recent = state.states[SENSOR_IDS.recent]!;
        const more = {
            ...recent,
            state: "4",
            attributes: { ...recent.attributes, species: [...RECENT, sighting({ species_code: "gretit1" })] },
        };
        element.hass = { ...state, states: { ...state.states, [SENSOR_IDS.recent]: more } };
        await element.updateComplete;
        expect(render).toHaveBeenCalled();
    });

    it.each([
        ["fi", "the card", "fi"],
        ["fi-FI", "the card", "fi"],
        ["FI-fi", "the card", "fi"],
        ["en", "the card", "en"],
        ["sv", "the card", "en"],
        ["fi", "the message of a missing area", "fi"],
        ["sv", "the message of a missing area", "en"],
        ["fi", "the line", "fi"],
    ])("marks its texts in %s on %s as %s for hyphenation", async (language, shown, expected) => {
        const config = shown === "the card" ? {} : shown === "the line" ? { layout: "line" as const } : { device: "gone0001" };
        const element = await card({ ...hass(), locale: { language } }, config);
        expect(haCard(element).getAttribute("lang")).toBe(expected);
    });

    it("takes its language from Home Assistant's own when the profile has none", async () => {
        const element = await card({ ...hass(), locale: undefined, language: "fi" });
        expect(haCard(element).getAttribute("lang")).toBe("fi");
        expect(text(root(element).querySelector(".look-title"))).toBe("Lintuhavainnot");
    });

    describe("the line", () => {
        it("shows the newest notable sighting by name, with what it is, its date and its picture", async () => {
            const element = await card(hass(), { layout: "line" });
            expect(haCard(element).classList.contains("line")).toBe(true);
            expect(text(root(element).querySelector(".look-line-main"))).toBe("arosuohaukka");
            expect(text(root(element).querySelector(".look-rest-long"))).toBe("huomionarvoinen · 29.10.");
            expect(root(element).querySelector(".look-rest-short ha-icon")?.getAttribute("icon")).toBe("mdi:star");
            expect(text(root(element).querySelector(".look-rest-short"))).toBe("29.10.");
            expect(root(element).querySelector("img.line-picture")?.getAttribute("src")).toBe("https://upload.wikimedia.org/palhar1.jpg");
        });

        it("shows the species most lately first seen this year when nothing is notable", async () => {
            const element = await card(hass({ notable: [] }), { layout: "line", icon: "mdi:binoculars" });
            expect(text(root(element).querySelector(".look-line-main"))).toBe("arosuohaukka");
            expect(text(root(element).querySelector(".look-rest-long"))).toBe("vuoden ensimmäinen · 29.10.");
            expect(root(element).querySelector(".look-disc ha-icon")?.getAttribute("icon")).toBe("mdi:binoculars");
        });

        it.each([
            ["an empty year", { notable: [], year: [] }, "Tämän vuoden listalla ei ole vielä lajeja"],
            [
                "no data from eBird",
                { notable: "unavailable" as const, year: "unavailable" as const },
                "Havainnot eivät ole juuri nyt saatavilla",
            ],
        ])("says so on %s", async (_case, lists, message) => {
            expect(text(root(await card(hass(lists), { layout: "line" })).querySelector(".look-line-main.quiet, .look-message"))).toBe(
                message,
            );
        });

        it("says so when neither of its sensors is found, rather than blaming eBird", async () => {
            const state = hass();
            const entities = { ...state.entities };
            delete entities[SENSOR_IDS.notable];
            delete entities[SENSOR_IDS.year_list];
            const element = await card({ ...state, entities }, { layout: "line" });
            expect(text(root(element).querySelector(".look-message"))).toBe("Anturia ei löydy");
        });

        it("puts where the bird was seen under its name, for a first of the year where the recent list last has it", async () => {
            const notable = await card(hass(), { layout: "line" });
            expect(text(root(notable).querySelector(".line-place"))).toBe("Esimerkkilahti, 3,2 km koilliseen");
            expect(root(notable).querySelector(".look-line")?.classList.contains("placed")).toBe(true);
            const first = await card(hass({ notable: [] }), { layout: "line" });
            expect(text(root(first).querySelector(".line-place"))).toBe("Esimerkkilahti, 3,2 km koilliseen");
            // A species the recent list no longer has is a name alone.
            const gone = await card(hass({ notable: [], recent: [] }), { layout: "line" });
            expect(root(gone).querySelector(".line-place")).toBeNull();
            expect(root(gone).querySelector(".look-line")?.classList.contains("placed")).toBe(false);
        });

        it("tells all there is of the bird in a popup that a hover on its date shows and a click pins", async () => {
            const element = await card(hass(), { layout: "line" });
            const tip = () => root(element).querySelector<HTMLElement>(".tip")!;
            const target = () => root(element).querySelector<HTMLElement>(".line-tip-target")!;
            expect(tip().hidden).toBe(true);
            target().dispatchEvent(new PointerEvent("pointerenter"));
            await element.updateComplete;
            expect(tip().hidden).toBe(false);
            expect(tip().querySelector(".tip-picture")?.getAttribute("src")).toBe("https://upload.wikimedia.org/palhar1.jpg");
            expect(text(tip().querySelector(".tip-title"))).toBe("arosuohaukka");
            expect([...tip().querySelectorAll(".tip-text")].map(text)).toEqual([
                "Circus macrourus",
                "huomionarvoinen, tarkastamaton",
                "IUCN NT",
            ]);
            expect([...tip().querySelectorAll(".tip-panel > div")].map(text)).toEqual([
                "29.10. 14.05, 1 yks.",
                "Esimerkkilahti, 3,2 km koilliseen",
                "3 havaintoerää 30 päivässä",
            ]);
            expect(tip().querySelector("a.tip-link")?.getAttribute("href")).toBe("https://ebird.org/species/palhar1");
            target().dispatchEvent(new PointerEvent("pointerleave"));
            await element.updateComplete;
            expect(tip().hidden).toBe(true);
            target().click();
            await element.updateComplete;
            target().dispatchEvent(new PointerEvent("pointerleave"));
            await element.updateComplete;
            expect(tip().classList.contains("pinned")).toBe(true);
            document.body.click();
            await element.updateComplete;
            expect(tip().hidden).toBe(true);
        });

        it("names a first of the year's sighting in its popup as the latest one", async () => {
            const element = await card(hass({ notable: [] }), { layout: "line" });
            const tip = root(element).querySelector<HTMLElement>(".tip")!;
            expect([...tip.querySelectorAll(".tip-text")].map(text)).toEqual(["Circus macrourus", "vuoden ensimmäinen 29.10.", "IUCN NT"]);
            expect(text(tip.querySelector(".tip-panel-name"))).toBe("Viimeisin havainto");
        });

        it("is one row of a sections view, and of a masonry view", async () => {
            const element = await card(hass(), { layout: "line" });
            expect(element.getGridOptions()).toEqual({ columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 });
            expect(element.getCardSize()).toBe(1);
        });
    });

    describe("its size", () => {
        /** The list starts 104 px from the card's top and its content is `tall`, with 16 px of padding under it. */
        function laidOut(element: BirdsNearbyCard, tall: number, shown = tall): HTMLElement {
            const box = haCard(element);
            const scroller = box.querySelector<HTMLElement>(".list")!;
            box.getBoundingClientRect = () => ({ top: 0 }) as DOMRect;
            scroller.getBoundingClientRect = () => ({ top: 104, height: shown }) as DOMRect;
            Object.defineProperty(scroller, "scrollHeight", { value: tall, configurable: true });
            Object.defineProperty(scroller, "clientHeight", { value: shown, configurable: true });
            vi.spyOn(window, "getComputedStyle").mockImplementation(
                (target) => (target === box ? { paddingBottom: "16px", borderBottomWidth: "0px" } : {}) as unknown as CSSStyleDeclaration,
            );
            return box;
        }

        it("ends the card on a whole row, the list showing three sightings whole", async () => {
            const element = await card(hass(), {}, "grid");
            const box = laidOut(element, 192);
            inside(element).fillRows(box);
            // 120 px around the list and its 192 are 312, five rows.
            expect(box.style.minHeight).toBe("312px");
            expect(box.querySelector<HTMLElement>(".list")!.style.maxHeight).toBe("");
        });

        it("gives a list past its five rows what the last whole row leaves, and scrolls it", async () => {
            const element = await card(hass(), {}, "grid");
            const box = laidOut(element, 900, 320);
            inside(element).fillRows(box);
            expect(box.style.minHeight).toBe("440px");
            expect(box.querySelector<HTMLElement>(".list")!.style.maxHeight).toBe("320px");
        });

        it("gives a problem in the list's place the card's least height", async () => {
            const element = await card(hass(), { device: "gone0001" }, "grid");
            inside(element).fillRows(haCard(element));
            expect(haCard(element).style.minHeight).toBe("184px");
        });

        it("leaves a card that is held, or not in a sections view, alone", async () => {
            for (const element of [await card(hass(), { grid_options: { rows: 6 } }, "grid"), await card(hass())]) {
                const box = laidOut(element, 192);
                inside(element).fillRows(box);
                expect(box.style.minHeight).toBe("");
            }
        });

        it("holds the list to its rows while following its content, and fills its cell while held", async () => {
            const follows = haCard(await card(hass(), { list_rows: 3 }, "grid"));
            expect(follows.classList.contains("follows")).toBe(true);
            expect(follows.getAttribute("style")).toBe("--birds-list: 192px");
            const held = haCard(await card(hass(), { grid_options: { rows: 6 } }, "grid"));
            expect(held.classList.contains("held")).toBe(true);
            expect(held.getAttribute("style")).toBe("height: 100%");
            const own = haCard(await card(hass(), { rows: 6 }));
            expect(own.getAttribute("style")).toBe("height: 376px");
        });

        it("tells a sections view its rows and a masonry view its height", async () => {
            expect((await card(hass())).getGridOptions()).toEqual({ columns: 12, min_columns: 9, max_columns: 12, min_rows: 3 });
            expect((await card(hass(), { rows: 6 })).getGridOptions()).toEqual({
                columns: 12,
                min_columns: 9,
                max_columns: 12,
                min_rows: 3,
                rows: 6,
            });
            // Five rows of the list and two for the rest, 448 px, which a sections view's whole rows make 504.
            expect((await card(hass())).getCardSize()).toBe(11);
        });
    });

    describe("the configuration", () => {
        const element = () => document.createElement("birds-nearby-card");
        const config = (fields: Record<string, unknown>) =>
            ({ type: "custom:birds-nearby-card", device: AREA, ...fields }) as BirdsNearbyCardConfig;

        it("names the options that are no longer in use", () => {
            expect(() => element().setConfig(config({ height_mode: "max", max_height: 500, row_step: "half" }))).toThrow(
                "These options are no longer in use, height_mode, max_height, row_step. Remove them.",
            );
            expect(() => element().setConfig(config({ scroll_indicator: "fade" }))).toThrow("scroll_indicator");
        });

        it.each([
            [{ layout: "grid" }, "Invalid option"],
            [{ device: 5 }, "Invalid configuration"],
            [{ title: 5 }, "Invalid option"],
            [{ icon_color: "red" }, "Invalid option"],
            [{ open_latest_month: "yes" }, "Invalid option"],
            [{ hide_scrollbar: 1 }, "Invalid option"],
            [{ rows: 2 }, "Invalid rows. It must be a whole number of at least 3."],
            [{ height: 100 }, "Invalid height. It must be a number of pixels, at least 184."],
            [{ list_rows: 0 }, "Invalid list_rows"],
        ])("refuses %o", (fields, message) => {
            expect(() => element().setConfig(config(fields))).toThrow(message);
        });

        it("is added from the picker with the first area", () => {
            const Card = customElements.get("birds-nearby-card") as unknown as {
                getStubConfig(hass?: HomeAssistant): Record<string, unknown>;
            };
            expect(Card.getStubConfig(hass())).toEqual({ device: AREA });
            expect(Card.getStubConfig()).toEqual({ device: "" });
        });
    });
});

describe("birds-nearby-card-editor", () => {
    function changed(value: Record<string, unknown>): unknown {
        const editor = new BirdsNearbyCardEditor();
        const listener = vi.fn();
        editor.addEventListener("config-changed", (event) => listener((event as CustomEvent).detail.config));
        (editor as unknown as { valueChanged(event: CustomEvent): void }).valueChanged(
            new CustomEvent("value-changed", { detail: { value: { type: "custom:birds-nearby-card", device: AREA, ...value } } }),
        );
        return listener.mock.calls[0][0];
    }

    /** The fields the editor hands ha-form for a configuration. */
    async function names(config: Record<string, unknown>): Promise<string[]> {
        const editor = new BirdsNearbyCardEditor();
        editor.hass = hass();
        editor.setConfig({ type: "custom:birds-nearby-card", device: AREA, ...config } as BirdsNearbyCardConfig);
        document.body.append(editor);
        await editor.updateComplete;
        const form = editor.shadowRoot!.querySelector("ha-form") as unknown as { schema: { name: string }[] };
        return form.schema.map((entry) => entry.name);
    }

    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("offers the full card's options, the greatest height only while the card follows its content", async () => {
        expect(await names({})).toEqual(["layout", "title", "icon", "icon_color", "device", "open_latest_month", "list_rows"]);
        expect(await names({ grid_options: { rows: 6 } })).not.toContain("list_rows");
    });

    it("offers the line its icon alone, and no colour without one", async () => {
        expect(await names({ layout: "line" })).toEqual(["layout", "icon", "icon_color", "device"]);
        expect(await names({ layout: "line", icon: "" })).toEqual(["layout", "icon", "device"]);
    });

    it("names the title an empty field brings back", async () => {
        const editor = new BirdsNearbyCardEditor();
        editor.hass = hass();
        editor.setConfig({ type: "custom:birds-nearby-card", device: AREA });
        document.body.append(editor);
        await editor.updateComplete;
        const form = editor.shadowRoot!.querySelector("ha-form") as unknown as { computeHelper(entry: { name: string }): string };
        expect(form.computeHelper({ name: "title" })).toContain("näytetään Lintuhavainnot.");
    });

    it("leaves the defaults and emptied fields out of the configuration, and the YAML-only options as they are", () => {
        expect(
            changed({
                title: "",
                icon: "mdi:bird",
                icon_color: true,
                layout: "full",
                open_latest_month: true,
                list_rows: 5,
                rows: 6,
                hide_scrollbar: true,
            }),
        ).toEqual({ type: "custom:birds-nearby-card", device: AREA, rows: 6, hide_scrollbar: true });
        expect(changed({ icon: undefined })).toMatchObject({ icon: "" });
        expect(changed({ layout: "line", icon: "mdi:bird", open_latest_month: false, list_rows: 3 })).toEqual({
            type: "custom:birds-nearby-card",
            device: AREA,
            layout: "line",
            open_latest_month: false,
            list_rows: 3,
        });
    });
});
