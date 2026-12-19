/**
 * A dashboard card for an area of the Birds Nearby integration: its notable sightings, recent species and year list, chosen
 * with a segmented control that carries their counts, each sighting opening to its picture, and the year list in panels by
 * the month each species was first seen. Or, as a line, the newest notable sighting or first of the year.
 */
import { LitElement, html, nothing } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { CARD_VERSION, DEFAULT_LIST_ROWS, LAYOUTS, LIST_MIN_ROWS, SENSORS, SENSOR_ICONS, iconOf } from "./const";
import type { SensorKey } from "./const";
import "./editor";
import { ScrollFade, fadeStyles } from "./fade";
import type { HomeAssistant } from "./hass";
import {
    cardSize,
    filledHeights,
    gridRows,
    heightStyle,
    listHeight,
    removedOptions,
    rowsHeight,
    validHeight,
    validListRows,
    validRows,
} from "./list-size";
import { LANGUAGE_CODES, browserLanguage, translate } from "./localize/localize";
import {
    fitSegments,
    lineRest,
    lookHeader,
    lookLine,
    lookMessage,
    lookScroll,
    lookSegments,
    markBar,
    measureLine,
    nothingToShow,
    problem,
    revealIn,
    segments,
} from "./look";
import type { LineFit } from "./look";
import {
    areaDevices,
    areaSensors,
    countOf,
    formatClock,
    formatDay,
    formatNumber,
    listOf,
    localToday,
    monthName,
    newestOf,
    placeOf,
    threatened,
    yearMonths,
    yearSpecies,
} from "./sightings";
import type { Newest, NumberFormat } from "./sightings";
import { cardStyles } from "./styles";
import type { BirdsNearbyCardConfig, Sighting, YearSpecies } from "./types";

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

/** Under this width of card its padding is 12 px rather than 16. */
const NARROW_PX = 400;
/** How far the line's popup keeps from the card, and from the window's edge. */
const TIP_GAP_PX = 6;
const TIP_EDGE_PX = 8;
/** The least height the popup's content is given, however little room the window has. */
const TIP_LEAST_PX = 120;

/** Room for a measure read in fractions of a pixel, smaller than the 1/64 px a browser lays out in. */
const SLACK_PX = 0.01;

/** How many pictures a folded month shows beside its name. */
const FOLDED_PICTURES = 5;

/** The year list's panel of the species seen before the integration was set up. */
const BEFORE = "before";

const px = (value: string | undefined): number => Number.parseFloat(value ?? "") || 0;

/** Whether a text is cut short in its box. */
const cut = (element: Element): boolean => element.scrollWidth > element.clientWidth + SLACK_PX;

/** How much taller the list gets once its folds have slid open or shut: nothing while none is sliding. */
function slideLeft(part: HTMLElement): number {
    return [...part.querySelectorAll<HTMLElement>(".fold")].reduce((sum, fold) => {
        const full = fold.classList.contains("open") ? (fold.firstElementChild?.scrollHeight ?? 0) : 0;
        return sum + full - fold.getBoundingClientRect().height;
    }, 0);
}

export class BirdsNearbyCard extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    /** "grid" in a sections view, as Home Assistant sets it. */
    @property({ attribute: false }) public layout?: string;
    @state() private config?: BirdsNearbyCardConfig;
    /** The list chosen by hand. Until then the card opens on the notable sightings when there are any. */
    @state() private tab?: SensorKey;
    /** The opened sighting or species, as its list and species. */
    @state() private open?: string;
    /** The year list's panels opened or shut by hand, by month, until the page is loaded again. */
    @state() private folds = new Map<string, boolean>();
    @state() private narrow = false;
    /** How the line's rest fit at the last measure. */
    @state() private lineFit: LineFit = { rest: "words", label: true };
    /** The line's popup: shown by a hover or focus, or pinned by a click. */
    @state() private tip: "shown" | "pinned" | undefined;
    @state() private tipAbove = false;
    /** Whether a fold is sliding, which hides the scrollbar's thumb, as it would change size on every frame. */
    @state() private sliding = false;
    /** The viewer's day at the last redraw: a date of an earlier year is written with its year from New Year on. */
    private drawnOn?: string;
    /** The sightings opened since the list was chosen, whose details stay drawn so they can slide shut. */
    private drawn = new Set<string>();
    /** The year list's panels that have been open, whose species stay drawn so they can slide shut. A shut one has none. */
    private panelsDrawn = new Set<string>();
    private slideTimer?: number;
    private frame?: number;
    private observed?: Element;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measureSoon());

    constructor() {
        super();
        // Fades the list's edges where it scrolls, through the card's own lifecycle.
        new ScrollFade(
            this,
            () => this.renderRoot.querySelectorAll<HTMLElement>("ha-card > .list"),
            () => this.config?.hide_scrollbar === true,
        );
    }

    public connectedCallback(): void {
        super.connectedCallback();
        // Back on the page, the card is observed and measured again, as it was let go when it left.
        if (this.hasUpdated) {
            this.requestUpdate();
        }
        // A font that arrives after the card has measured changes its texts' widths but not the card's.
        void document.fonts?.ready.then(() => this.measureSoon());
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        window.clearTimeout(this.slideTimer);
        // A fold that was sliding ends no slide while the card is off the page.
        this.sliding = false;
        this.resizes?.disconnect();
        this.observed = undefined;
        cancelAnimationFrame(this.frame ?? 0);
        this.closeTip();
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("birds-nearby-card-editor");
    }

    /** Offers the first area there is when the card is added from the picker. */
    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        return { device: hass ? (areaDevices(hass)[0] ?? "") : "" };
    }

    public setConfig(config: BirdsNearbyCardConfig): void {
        const language = browserLanguage();
        if (!config || (config.device != null && typeof config.device !== "string")) {
            throw new Error(translate(language, "common.invalid_configuration"));
        }
        const removed = removedOptions(config);
        if (removed.length > 0) {
            throw new Error(translate(language, "common.removed_options").replace("{options}", removed.join(", ")));
        }
        const badTypes =
            (config.layout != null && !LAYOUTS.includes(config.layout)) ||
            (config.title != null && typeof config.title !== "string") ||
            (config.icon != null && typeof config.icon !== "string") ||
            (config.icon_color != null && typeof config.icon_color !== "boolean") ||
            (config.hide_scrollbar != null && typeof config.hide_scrollbar !== "boolean") ||
            (config.open_latest_month != null && typeof config.open_latest_month !== "boolean");
        if (badTypes) {
            throw new Error(translate(language, "common.invalid_option"));
        }
        if (!validRows(config, LIST_MIN_ROWS)) {
            throw new Error(translate(language, "common.invalid_rows").replace("{min}", String(LIST_MIN_ROWS)));
        }
        if (!validHeight(config, LIST_MIN_ROWS)) {
            throw new Error(translate(language, "common.invalid_height").replace("{min}", String(rowsHeight(LIST_MIN_ROWS))));
        }
        if (!validListRows(config)) {
            throw new Error(translate(language, "common.invalid_list_rows"));
        }
        if (this.config && this.config.device !== (config.device ?? "")) {
            // Another area's opened sighting and months are none of this one's.
            this.open = undefined;
            this.drawn = new Set();
            this.folds = new Map();
            this.panelsDrawn = new Set();
        }
        if (this.config && this.config.open_latest_month !== config.open_latest_month) {
            this.folds = new Map();
            this.panelsDrawn = new Set();
        }
        this.config = { ...config, device: config.device ?? "" };
    }

    private isLine(): boolean {
        return this.config?.layout === "line";
    }

    /** The configuration with the card's own default for the list's greatest height. */
    private sized(): BirdsNearbyCardConfig | Record<string, never> {
        return this.config ? { ...this.config, list_rows: this.config.list_rows ?? DEFAULT_LIST_ROWS } : {};
    }

    public getCardSize(): number {
        return this.isLine() ? 1 : cardSize(this.sized());
    }

    /**
     * A whole section, and never wider. The full card is never narrower than three quarters of one, as on a phone's half a
     * section a species' name would have room for a syllable or two beside its picture. The line is one row.
     */
    public getGridOptions(): Record<string, unknown> {
        if (this.isLine()) {
            return { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
        }
        const rows = gridRows(this.config ?? {});
        return { columns: 12, min_columns: 9, max_columns: 12, min_rows: LIST_MIN_ROWS, ...(rows === undefined ? {} : { rows }) };
    }

    protected shouldUpdate(changed: PropertyValues): boolean {
        const previous = changed.get("hass") as HomeAssistant | undefined;
        // A card moved to another place starts following its size again at its next render.
        if (
            !this.observed ||
            !this.config ||
            !this.hass ||
            changed.size > 1 ||
            !changed.has("hass") ||
            !previous ||
            this.drawnOn !== localToday()
        ) {
            return true;
        }
        if (
            previous.entities !== this.hass.entities ||
            previous.devices !== this.hass.devices ||
            previous.locale !== this.hass.locale ||
            previous.language !== this.hass.language
        ) {
            return true;
        }
        // Home Assistant hands the card every state change in the house; only the area's sensors matter.
        const sensors = Object.values(areaSensors(this.hass, this.config.device));
        return sensors.some((id) => previous.states[id] !== this.hass?.states[id]);
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        this.drawnOn = localToday();
        const sensors = areaSensors(this.hass, this.config.device);
        const found = Boolean(this.hass.devices?.[this.config.device]) && Object.keys(sensors).length > 0;
        if (this.isLine()) {
            return found ? this.line(this.hass, sensors) : this.lineProblem(this.reason(true));
        }
        const held = heightStyle(this.config, this.layout) !== "";
        const classes = ["full", held ? "held" : "follows", this.narrow && "narrow", this.sliding && "look-sliding"]
            .filter(Boolean)
            .join(" ");
        const style = heightStyle(this.config, this.layout) || `--birds-list: ${listHeight(this.sized())}px`;
        if (!found) {
            return html`<ha-card class=${classes} style=${style} lang=${this.textLanguage()}>
                ${this.ownHeader()} ${this.reason(false)}
            </ha-card>`;
        }
        const tab = this.chosen(this.hass, sensors);
        return html`<ha-card class=${classes} style=${style} lang=${this.textLanguage()} @transitionend=${this.slid}>
            ${this.header(this.hass, sensors)} ${this.choices(this.hass, sensors, tab)}
            <div class="list look-scroll ${tab === "year_list" ? "" : "sightings"}">
                <div class="body">${this.list(this.hass, tab, sensors)}</div>
            </div>
        </ha-card>`;
    }

    protected updated(): void {
        const card = this.renderRoot.querySelector("ha-card") ?? undefined;
        if (card !== this.observed) {
            if (this.observed) this.resizes?.unobserve(this.observed);
            if (card) this.resizes?.observe(card);
            this.observed = card;
        }
        // Before the frame is drawn, so nothing shows for a frame in a way it doesn't fit.
        this.fit();
        this.measureSoon();
    }

    /** The list shown: the one chosen by hand, else the notable sightings while there are any, else the recent ones. */
    private chosen(hass: HomeAssistant, sensors: Partial<Record<SensorKey, string>>): SensorKey {
        return this.tab ?? ((countOf(hass, sensors.notable) ?? 0) > 0 ? "notable" : "recent");
    }

    // ---- Problems ----

    /** Why there is no area to show. */
    private reason(beside: boolean): TemplateResult {
        return this.config?.device
            ? problem("missing", this.text("common.no_area"), { beside })
            : problem("setup", this.text("common.choose_area"), { beside });
    }

    private lineProblem(message: TemplateResult): TemplateResult {
        return html`<ha-card class="line look-line" lang=${this.textLanguage()}>${message}</ha-card>`;
    }

    /** The header over a problem, with only the icon and the title that the configuration itself has. */
    private ownHeader(): TemplateResult | typeof nothing {
        const title = this.config?.title?.trim();
        const icon = this.config?.icon?.trim();
        return title || icon
            ? html`<div class="look-header">
                  ${icon ? html`<span class="look-disc"><ha-icon icon=${icon}></ha-icon></span>` : nothing}
                  ${title ? html`<div class="look-title" title=${title}>${title}</div>` : nothing}
              </div>`
            : nothing;
    }

    // ---- The header and the segments ----

    /** The icon in its disc, in the warning colour while there are notable sightings. */
    private disc(hass: HomeAssistant, sensors: Partial<Record<SensorKey, string>>): TemplateResult | typeof nothing {
        const icon = iconOf(this.config!);
        const warns = this.config!.icon_color !== false && (countOf(hass, sensors.notable) ?? 0) > 0;
        return icon ? html`<span class="look-disc ${warns ? "warns" : ""}"><ha-icon icon=${icon}></ha-icon></span>` : nothing;
    }

    /** The card's title, or none for a title of only spaces. */
    private titleText(): string {
        return (this.config?.title ?? this.text("common.title")).trim();
    }

    /**
     * The header with the area's name at its right, or on a line of its own under the title when it doesn't fit beside
     * it. Both are always laid out, the one not shown hidden, so the header's height never changes and the name beside the
     * title can be measured either way. With no title and no icon there is no header.
     */
    private header(hass: HomeAssistant, sensors: Partial<Record<SensorKey, string>>): TemplateResult | typeof nothing {
        const title = this.titleText();
        const disc = this.disc(hass, sensors);
        if (!title && disc === nothing) {
            return nothing;
        }
        const area = this.areaName();
        return html`<div class="head">
            <div class="look-header">
                ${disc}
                <div class="look-title" title=${title}>${title}</div>
                <span class="area beside" title=${area}>${area}</span>
            </div>
            <div class="look-sub area under" title=${area}>${area}</div>
        </div>`;
    }

    /** The segmented control that chooses the list, each list with its count. */
    private choices(hass: HomeAssistant, sensors: Partial<Record<SensorKey, string>>, chosen: SensorKey): TemplateResult {
        return segments(
            SENSORS.map((key) => {
                const count = countOf(hass, sensors[key]);
                return {
                    value: key,
                    name: this.text(`tabs.${key}`),
                    icon: SENSOR_ICONS[key],
                    count: count === null ? "–" : formatNumber(count, this.numberFormat()),
                    warns: key === "notable" && (count ?? 0) > 0,
                };
            }),
            chosen,
            (key) => this.choose(key),
        );
    }

    private choose(key: SensorKey): void {
        this.tab = key;
        this.open = undefined;
        this.drawn = new Set();
        this.renderRoot.querySelector(".list")?.scrollTo({ top: 0 });
    }

    // ---- The lists ----

    private list(hass: HomeAssistant, tab: SensorKey, sensors: Partial<Record<SensorKey, string>>): TemplateResult {
        // A disabled sensor isn't in the frontend's registry at all, which is no fault of eBird's.
        if (!sensors[tab]) {
            return nothingToShow("mdi:help-circle-outline", this.text("common.not_found"));
        }
        if (tab === "year_list") {
            const species = listOf<YearSpecies>(hass, sensors.year_list, "species");
            if (!species) {
                return nothingToShow("mdi:cloud-off-outline", this.text("common.unavailable"));
            }
            return species.length ? this.yearList(species) : nothingToShow("mdi:bird", this.text("empty.year_list"));
        }
        const notable = listOf<Sighting>(hass, sensors.notable, "sightings");
        const sightings = tab === "notable" ? notable : listOf<Sighting>(hass, sensors.recent, "species");
        if (!sightings) {
            return nothingToShow("mdi:cloud-off-outline", this.text("common.unavailable"));
        }
        if (!sightings.length) {
            if (tab === "notable") {
                return nothingToShow("mdi:star-outline", this.text("empty.notable"));
            }
            const days = Number(hass.states[sensors.recent ?? ""]?.attributes.days ?? 7);
            return nothingToShow(
                "mdi:bird",
                this.text(days === 1 ? "empty.recent_one" : "empty.recent_other").replace("{days}", String(days)),
            );
        }
        const notableSpecies = new Set((notable ?? []).map((sighting) => sighting.species_code));
        return html`${sightings.map((sighting) => this.sighting(tab, sighting, tab === "recent" && notableSpecies.has(sighting.species_code)))}`;
    }

    private toggle(key: string): void {
        const opening = this.open !== key;
        this.open = opening ? key : undefined;
        if (opening) {
            this.drawn.add(key);
        }
        this.startSliding();
    }

    /** A sighting's row and its fold, which the row opens and shuts. */
    private sighting(tab: SensorKey, sighting: Sighting, notable: boolean): TemplateResult {
        const key = `${tab}:${sighting.species_code}`;
        const place = placeOf(sighting, this.numberFormat());
        const amount = this.amount(sighting.count);
        const day = formatDay(sighting.observed, this.language(), localToday());
        const clock = formatClock(sighting.observed, this.language());
        const when = [day, clock].filter(Boolean).join(" ");
        return this.foldingRow(
            key,
            sighting,
            html`<span class="name"
                    ><span class="name-text" title=${sighting.name}>${sighting.name}</span>${this.badges(sighting, notable)}</span
                >
                <span class="minor scientific" title=${sighting.scientific_name}>${sighting.scientific_name}</span>
                <span class="minor place" title=${place}>${place}</span>`,
            html`<span class="side">
                <span class="amount" title=${amount}>${amount}</span>
                <span class="when" title=${when}>${day}${clock ? html`<span class="clock"> ${clock}</span>` : nothing}</span>
            </span>`,
            sighting.reports,
        );
    }

    /** A row that opens to its species' picture, with the texts and the side given, and its fold under it. */
    private foldingRow(
        key: string,
        species: Pick<Sighting, "name" | "url" | "picture" | "picture_credit">,
        texts: TemplateResult,
        side: TemplateResult,
        reports?: number,
    ): TemplateResult {
        const open = this.open === key;
        return html`<div class="sighting">
            <button class="row" data-key=${key} aria-expanded=${open ? "true" : "false"} @click=${() => this.toggle(key)}>
                ${this.thumbnail(species.picture)}
                <span class="texts">${texts}</span>
                ${side}
                <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
            </button>
            <div class="fold ${open ? "open" : ""}" ?inert=${!open}>
                <div class="fold-in">${open || this.drawn.has(key) ? this.detail(species, reports) : nothing}</div>
            </div>
        </div>`;
    }

    private thumbnail(picture: string | undefined, kind = "thumbnail"): TemplateResult {
        return picture
            ? html`<img class=${kind} src=${picture} alt="" loading="lazy" />`
            : html`<span class="${kind} none"><ha-icon icon="mdi:bird"></ha-icon></span>`;
    }

    /**
     * Each after the name, a pill of its status's colour, or where its word doesn't fit a mark with its word as the
     * tooltip. A threatened species' category is short enough to stay as it is.
     */
    private badges(sighting: Sighting, notable: boolean): TemplateResult {
        const notableWord = this.text("row.notable");
        const unreviewedWord = this.text("row.unreviewed");
        return html`${
            notable
                ? html` <span class="badge notable" title=${notableWord}
                      ><span class="badge-word">${notableWord}</span><ha-icon class="badge-mark" icon="mdi:star"></ha-icon
                  ></span>`
                : nothing
        }${
            sighting.reviewed === false
                ? html` <span class="badge unreviewed" title=${unreviewedWord}
                      ><span class="badge-word">${unreviewedWord}</span><span class="badge-mark letter">?</span></span
                  >`
                : nothing
        }${threatened(sighting) ? html` <span class="badge threatened">${sighting.iucn_status}</span>` : nothing}`;
    }

    private amount(count: number | null): string {
        if (count === null) {
            return this.text("row.present");
        }
        return this.text(count === 1 ? "row.count_one" : "row.count_other").replace("{count}", formatNumber(count, this.numberFormat()));
    }

    /** A species' picture at full width with its credit, and its page on eBird. */
    private detail(species: Pick<Sighting, "name" | "url" | "picture" | "picture_credit">, reports?: number): TemplateResult {
        return html`<div class="detail">
            ${
                species.picture
                    ? html`<img class="picture" src=${species.picture} alt=${species.name} />
                          ${species.picture_credit ? html`<div class="credit">${species.picture_credit}</div>` : nothing}`
                    : html`<div class="credit">${this.text("row.no_picture")}</div>`
            }
            <div class="links">
                ${
                    reports
                        ? html`<span
                              >${this.text(reports === 1 ? "row.reports_one" : "row.reports_other").replace(
                                  "{count}",
                                  formatNumber(reports, this.numberFormat()),
                              )}</span
                          >`
                        : html`<span></span>`
                }
                <a href=${species.url} target="_blank" rel="noopener noreferrer">${this.text("row.ebird")}</a>
            </div>
        </div>`;
    }

    /** The year list as panels: a month for each month a species was first seen, the newest first, then those from before. */
    private yearList(species: YearSpecies[]): TemplateResult {
        const { dated, before } = yearSpecies(species);
        const months = yearMonths(dated);
        const language = this.language();
        return html`${months.map((month, index) =>
            this.panel(month.key, monthName(month.key, language), month.species, index === 0 && this.config?.open_latest_month !== false),
        )}${before.length ? this.panel(BEFORE, this.text("year.before_installation"), before, false) : nothing}`;
    }

    private panelOpen(key: string, opens: boolean): boolean {
        return this.folds.get(key) ?? opens;
    }

    /** A panel with its name and count, and a fold of its species, which its name opens and shuts. */
    private panel(key: string, name: string, species: YearSpecies[], opens: boolean): TemplateResult {
        const open = this.panelOpen(key, opens);
        if (open) {
            this.panelsDrawn.add(key);
        }
        return html`<div class="panel">
            <button
                class="panel-head"
                aria-expanded=${open ? "true" : "false"}
                @click=${() => {
                    this.folds = new Map(this.folds).set(key, !open);
                    this.startSliding();
                }}
            >
                <span class="panel-name">${name}</span>
                <span class="pill">${formatNumber(species.length, this.numberFormat())}</span>
                ${
                    open
                        ? nothing
                        : html`<span class="folded"
                              >${species.slice(0, FOLDED_PICTURES).map((item) => this.thumbnail(item.picture, "mini"))}</span
                          >`
                }
                <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
            </button>
            <div class="fold ${open ? "open" : ""}" ?inert=${!open}>
                <div class="fold-in">${this.panelsDrawn.has(key) ? species.map((item) => this.yearRow(item)) : nothing}</div>
            </div>
        </div>`;
    }

    private yearRow(item: YearSpecies): TemplateResult {
        const language = this.language();
        const today = localToday();
        const lastYear = item.last_year ? this.text("year.last_year").replace("{date}", formatDay(item.last_year, language, today)) : "";
        const first = item.first_seen ? formatDay(item.first_seen, language, today) : "";
        return this.foldingRow(
            `year_list:${item.species_code}`,
            { ...item, url: `https://ebird.org/species/${item.species_code}` },
            html`<span class="name"><span class="name-text" title=${item.name}>${item.name}</span></span>
                ${item.scientific_name ? html`<span class="minor scientific" title=${item.scientific_name}>${item.scientific_name}</span>` : nothing}
                ${lastYear ? html`<span class="minor place" title=${lastYear}>${lastYear}</span>` : nothing}`,
            // An empty side too, so the chevron stays in its column.
            html`<span class="side">${first ? html`<span class="amount" title=${first}>${first}</span>` : nothing}</span>`,
        );
    }

    // ---- Folding ----

    private startSliding(): void {
        this.sliding = true;
        window.clearTimeout(this.slideTimer);
        this.slideTimer = window.setTimeout(() => (this.sliding = false), 1000);
        // With motion reduced nothing slides and no slide ends.
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
            void this.updateComplete.then(() => {
                window.clearTimeout(this.slideTimer);
                this.sliding = false;
            });
        }
    }

    /**
     * A fold that has slid lets the scrollbar's thumb back, unless another is still sliding. A sighting that opened under
     * the list's edge is scrolled into view, as little as shows it.
     */
    private readonly slid = (event: TransitionEvent): void => {
        const target = event.target as HTMLElement;
        if (event.propertyName !== "grid-template-rows" || !target.classList?.contains("fold")) {
            return;
        }
        const list = this.renderRoot.querySelector<HTMLElement>(".list");
        const row = target.previousElementSibling as HTMLElement | null;
        if (list && row && target.classList.contains("open") && row.classList.contains("row")) {
            revealIn(list, row, target);
        }
        const moving = [...this.renderRoot.querySelectorAll(".fold")].some(
            (fold) => fold !== target && (fold.getAnimations?.().length ?? 0) > 0,
        );
        if (!moving) {
            window.clearTimeout(this.slideTimer);
            this.sliding = false;
        }
    };

    // ---- The line ----

    /**
     * One row: the newest notable sighting by name, else the species most lately first seen this year, with where it was
     * seen under it, and what it is, its date and its picture at the right. The disc is in the warning colour while there
     * are notable sightings. The date and the picture open a popup with all there is to know of the bird.
     */
    private line(hass: HomeAssistant, sensors: Partial<Record<SensorKey, string>>): TemplateResult {
        const card = (main: string, rest: TemplateResult | typeof nothing = nothing, tone = "", place = "") =>
            html`<ha-card class="line" lang=${this.textLanguage()}>
                <div class="look-line look-line-inset look-fit-${this.lineFit.rest} ${place ? "placed" : ""}">
                    ${this.disc(hass, sensors)}<span class="line-texts"
                        ><span class="look-line-main ${tone}" title=${main}>${main}</span>${
                            place ? html`<span class="line-place" title=${place}>${place}</span>` : nothing
                        }</span
                    >${rest}
                </div>
            </ha-card>`;
        // Disabled sensors aren't in the frontend's registry at all, which is no fault of eBird's.
        if (!sensors.notable && !sensors.year_list) {
            return this.lineProblem(problem("missing", this.text("common.not_found"), { beside: true }));
        }
        const notable = listOf<Sighting>(hass, sensors.notable, "sightings");
        const year = listOf<YearSpecies>(hass, sensors.year_list, "species");
        if (!notable && !year) {
            return this.lineProblem(problem("unavailable", this.text("common.unavailable"), { beside: true }));
        }
        const newest = newestOf(notable, year);
        if (!newest) {
            return card(this.text("empty.year_list"), nothing, "quiet");
        }
        const today = localToday();
        const language = this.language();
        // A species first seen this year is placed where it was seen last, the newest sighting the recent list has of it.
        const sighting =
            newest.kind === "notable"
                ? newest.sighting
                : listOf<Sighting>(hass, sensors.recent, "species")?.find((item) => item.species_code === newest.species.species_code);
        const [species, what, date] =
            newest.kind === "notable"
                ? [newest.sighting, this.text("row.notable"), formatDay(newest.sighting.observed, language, today)]
                : [newest.species, this.text("line.first_of_year"), formatDay(newest.species.first_seen!, language, today)];
        const parts = html`${lineRest(
            [{ long: what, short: date, icon: newest.kind === "notable" ? "mdi:star" : "mdi:calendar-star" }, { long: date }],
            this.lineFit,
        )}
        ${this.thumbnail(species.picture, "line-picture")}`;
        const rest = html`<button
                class="line-tip-target ${this.tip === "pinned" ? "open" : ""}"
                aria-expanded=${this.tip === "pinned" ? "true" : "false"}
                aria-label=${`${species.name}, ${what} ${date}`}
                @pointerenter=${() => !this.tip && (this.tip = "shown")}
                @pointerleave=${() => this.tip === "shown" && (this.tip = undefined)}
                @focus=${(event: FocusEvent) => (event.target as HTMLElement).matches(":focus-visible") && !this.tip && (this.tip = "shown")}
                @blur=${() => this.tip === "shown" && (this.tip = undefined)}
                @click=${this.tipClick}
            >
                ${parts}
            </button>
            ${this.tipBox(newest, sighting)}`;
        return card(species.name, rest, "species", sighting ? placeOf(sighting, this.numberFormat()) : "");
    }

    /**
     * The line's popup: the bird's picture and its credit, its name, what it is, and its sighting as a panel: the notable
     * one, or for a first of the year the newest one the recent list has, named as such. Its page on eBird last.
     */
    private tipBox(newest: Newest, sighting: Sighting | undefined): TemplateResult {
        const language = this.language();
        const today = localToday();
        const species = newest.kind === "notable" ? newest.sighting : newest.species;
        const facts =
            newest.kind === "notable"
                ? [
                      [this.text("row.notable"), newest.sighting.reviewed === false ? this.text("row.unreviewed") : ""]
                          .filter(Boolean)
                          .join(", "),
                  ]
                : [
                      `${this.text("line.first_of_year")} ${formatDay(newest.species.first_seen!, language, today)}`,
                      newest.species.last_year
                          ? this.text("year.last_year").replace("{date}", formatDay(newest.species.last_year, language, today))
                          : "",
                  ];
        // Any status the sighting has, where the rows show only a threatened one.
        if (sighting?.iucn_status) {
            facts.push(`IUCN ${sighting.iucn_status}`);
        }
        const clock = sighting ? formatClock(sighting.observed, language) : null;
        const reports = sighting?.reports;
        return html`<div class="tip ${this.tip ?? ""} ${this.tipAbove ? "above" : ""}" ?hidden=${!this.tip} role="tooltip">
            <div class="tip-in look-scroll">
                ${
                    species.picture
                        ? html`<img class="tip-picture" src=${species.picture} alt="" loading="lazy" />
                              ${species.picture_credit ? html`<div class="credit">${species.picture_credit}</div>` : nothing}`
                        : nothing
                }
                <div class="tip-title">
                    <ha-icon icon=${newest.kind === "notable" ? "mdi:star" : "mdi:calendar-star"}></ha-icon><span>${species.name}</span>
                </div>
                ${species.scientific_name ? html`<div class="tip-text scientific">${species.scientific_name}</div>` : nothing}
                ${facts.filter(Boolean).map((fact) => html`<div class="tip-text">${fact}</div>`)}
                ${
                    sighting
                        ? html`<div class="tip-panel">
                              ${newest.kind === "first" ? html`<div class="tip-panel-name">${this.text("line.latest")}</div>` : nothing}
                              <div>
                                  ${[formatDay(sighting.observed, language, today), clock].filter(Boolean).join(" ")},
                                  ${this.amount(sighting.count)}
                              </div>
                              <div>${placeOf(sighting, this.numberFormat())}</div>
                              ${
                                  reports
                                      ? html`<div>
                                            ${this.text(reports === 1 ? "row.reports_one" : "row.reports_other").replace(
                                                "{count}",
                                                formatNumber(reports, this.numberFormat()),
                                            )}
                                        </div>`
                                      : nothing
                              }
                          </div>`
                        : nothing
                }
                <a
                    class="tip-link"
                    href=${sighting?.url ?? `https://ebird.org/species/${species.species_code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    >${this.text("row.ebird")}</a
                >
            </div>
        </div>`;
    }

    /** A click or a tap on the date and the picture pins the popup, so its link takes clicks, or closes it again. */
    private readonly tipClick = (event: MouseEvent): void => {
        event.stopPropagation();
        if (this.tip === "pinned") {
            this.closeTip();
            return;
        }
        this.tip = "pinned";
        document.addEventListener("click", this.outsideClick, true);
    };

    private closeTip(): void {
        this.tip = undefined;
        document.removeEventListener("click", this.outsideClick, true);
    }

    /** A click anywhere else on the page closes a pinned popup. */
    private readonly outsideClick = (event: MouseEvent): void => {
        if (!event.composedPath().includes(this)) {
            this.closeTip();
        }
    };

    /**
     * The popup under the line, or over it where the window has no room below and more above. It is never taller than the
     * room on its side, and scrolls past that, so it stays inside the window.
     */
    private placeTip(card: HTMLElement): void {
        const tip = card.querySelector<HTMLElement>(".tip");
        const inner = tip?.querySelector<HTMLElement>(".tip-in");
        if (!tip || !inner || !this.tip) {
            return;
        }
        const box = card.getBoundingClientRect();
        const below = window.innerHeight - box.bottom - TIP_GAP_PX - TIP_EDGE_PX;
        const over = box.top - TIP_GAP_PX - TIP_EDGE_PX;
        // The box's own padding and border, around its content's full height, which a scroll height gives whatever the cap.
        const frame = tip.offsetHeight - inner.clientHeight;
        const above = inner.scrollHeight + frame > below && over > below;
        inner.style.maxHeight = `${Math.max((above ? over : below) - frame, TIP_LEAST_PX)}px`;
        markBar(this, inner);
        if (above !== this.tipAbove) {
            this.tipAbove = above;
        }
    }

    // ---- Measuring ----

    /** Measured after every render and every change in the card's size, on the next frame and once however often it is asked. */
    private measureSoon(): void {
        cancelAnimationFrame(this.frame ?? 0);
        this.frame = requestAnimationFrame(() => {
            const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
            const width = card?.offsetWidth ?? 0;
            if (!card || width === 0) {
                return;
            }
            if (!this.isLine() && width < NARROW_PX !== this.narrow) {
                this.narrow = !this.narrow;
                return;
            }
            this.fit();
            if (this.isLine()) {
                this.placeTip(card);
            } else {
                markBar(this, card.querySelector<HTMLElement>(".look-scroll"));
                this.fillRows(card);
            }
        });
    }

    /**
     * Everything that gives way where it doesn't fit, each measured laid out as it would be with room enough, so whether it
     * fits never depends on the last measure: the area's name beside the title, the segments' names, the rows' times and
     * their badges' words, and the line's words after its species.
     */
    private fit(): void {
        const root = this.renderRoot;
        const head = root.querySelector<HTMLElement>(".head");
        const beside = head?.querySelector<HTMLElement>(".area.beside");
        if (head && beside) {
            head.classList.toggle("area-under", cut(beside));
        }
        fitSegments(root);
        this.fitRows();
        const line = root.querySelector<HTMLElement>(".look-line");
        if (line) {
            const fit = measureLine(line, this.lineFit);
            if (fit.rest !== this.lineFit.rest) {
                this.lineFit = fit;
            }
        }
    }

    /**
     * A badge whose word doesn't fit beside the name is a mark, the name having the first claim. The times go from every
     * date while any text in the rows would be cut short beside them with the badges that would then be marks, decided
     * once for the list so the dates line up. The badges are then measured again in the room the times left.
     */
    private fitRows(): void {
        const body = this.renderRoot.querySelector<HTMLElement>(".list > .body");
        if (!body) {
            return;
        }
        const badges = [...body.querySelectorAll<HTMLElement>(".badge:not(.threatened)")];
        const mark = () => {
            badges.forEach((badge) => badge.classList.remove("mark"));
            badges.filter(cut).forEach((badge) => badge.classList.add("mark"));
        };
        body.classList.remove("no-time");
        mark();
        const texts = body.querySelectorAll<HTMLElement>(".sighting > .row .name-text, .sighting > .row .minor");
        if (body.querySelector(".clock") && [...texts].some(cut)) {
            body.classList.add("no-time");
            mark();
        }
    }

    /**
     * Following its content in a sections view, the card ends on a whole row, so the cards under it stay on the rows. What
     * that leaves over goes to a list that scrolls, and otherwise is under the list. The height is the one the card comes
     * to once its folds have slid, so the card slides there with them rather than a row at a time.
     */
    private fillRows(card: HTMLElement): void {
        const list = card.querySelector<HTMLElement>(":scope > .list");
        if (this.layout !== "grid" || heightStyle(this.config ?? {}, this.layout) !== "") {
            card.style.minHeight = "";
            list?.style.removeProperty("max-height");
            return;
        }
        if (!list) {
            // A problem in the list's place fills whatever height there is, so it is given the list's least.
            card.style.minHeight = `${rowsHeight(LIST_MIN_ROWS)}px`;
            return;
        }
        const box = card.getBoundingClientRect();
        const style = getComputedStyle(card);
        const foot = px(style.paddingBottom) + px(style.borderBottomWidth);
        const listBox = list.getBoundingClientRect();
        // A scroll height is a whole number, so a list that shows all of its content is measured by its box.
        const tall = (list.scrollHeight > list.clientHeight ? list.scrollHeight : listBox.height) + slideLeft(list);
        const fill = filledHeights(listBox.top - box.top + foot, tall, listHeight(this.sized()));
        card.style.minHeight = `${fill.card}px`;
        if (fill.list === undefined) {
            list.style.removeProperty("max-height");
        } else {
            list.style.maxHeight = `${fill.list}px`;
        }
    }

    // ---- Texts ----

    private areaName(): string {
        const device = this.hass?.devices?.[this.config?.device ?? ""];
        return device?.name_by_user || device?.name || "";
    }

    private numberFormat(): NumberFormat {
        return { language: this.language(), number_format: this.hass?.locale?.number_format };
    }

    private text(key: string): string {
        return translate(this.language(), key);
    }

    private language(): string {
        return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
    }

    /** The language the card's texts are in: the viewer's when the card has it, otherwise English, which it falls back to. */
    private textLanguage(): string {
        const code = this.language().split(/[-_]/)[0].toLowerCase();
        return LANGUAGE_CODES.includes(code) ? code : "en";
    }

    static get styles(): CSSResultGroup {
        return [lookHeader, lookSegments, lookScroll, lookLine, lookMessage, fadeStyles, cardStyles];
    }
}

// The card registers itself once, also if a copy installed some other way is loaded too.
if (!customElements.get("birds-nearby-card")) {
    console.info(
        `%c  BIRDS-NEARBY-CARD \n%c  ${CARD_VERSION}    `,
        "color: orange; font-weight: bold; background: black",
        "color: white; font-weight: bold; background: dimgray",
    );

    const registry = window as unknown as { customCards?: CardRegistration[] };
    registry.customCards = registry.customCards ?? [];
    registry.customCards.push({
        type: "birds-nearby-card",
        name: translate(browserLanguage(), "common.name"),
        description: translate(browserLanguage(), "common.description"),
        documentationURL: "https://github.com/jesmak/birds_nearby#birds-nearby-card",
        preview: true,
    });
    customElements.define("birds-nearby-card", BirdsNearbyCard);
}

declare global {
    interface HTMLElementTagNameMap {
        "birds-nearby-card": BirdsNearbyCard;
    }
}
