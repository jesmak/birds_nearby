/**
 * The card's visual editor: the layout, then the full card's title, the icon, the area, the year list's newest month and
 * the list's greatest height, which a card held to a height in a sections view has no use for. The rows, height and
 * scrollbar are set in YAML only.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { DEFAULT_ICON, DEFAULT_LIST_ROWS, LAYOUTS, PLATFORM, iconOf } from "./const";
import { helperOf, layoutField, listRowsField } from "./editor-parts";
import type { HomeAssistant } from "./hass";
import { heightStyle } from "./list-size";
import { browserLanguage, translate } from "./localize/localize";
import type { BirdsNearbyCardConfig } from "./types";

interface SchemaEntry {
    name: string;
}

const DEFAULTS: Record<string, unknown> = { layout: "full", icon: DEFAULT_ICON, icon_color: true, open_latest_month: true };

function schema(config: BirdsNearbyCardConfig, text: (key: string) => string) {
    const line = config.layout === "line";
    const held = heightStyle(config, "grid") !== "";
    return [
        layoutField(LAYOUTS, text),
        ...(line ? [] : [{ name: "title", selector: { text: {} } }]),
        { name: "icon", selector: { icon: {} } },
        ...(iconOf(config) ? [{ name: "icon_color", selector: { boolean: {} } }] : []),
        { name: "device", required: true, selector: { device: { filter: { integration: PLATFORM } } } },
        ...(line ? [] : [{ name: "open_latest_month", selector: { boolean: {} } }, ...listRowsField(held)]),
    ];
}

export class BirdsNearbyCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config?: BirdsNearbyCardConfig;

    public setConfig(config: BirdsNearbyCardConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        return html`
            <ha-form
                .hass=${this.hass}
                .data=${this.data(this.config)}
                .schema=${schema(this.config, (key) => this.text(key))}
                .computeLabel=${(entry: SchemaEntry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry: SchemaEntry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>
        `;
    }

    /** The configuration with the defaults filled in after its own keys, so an option set later goes to its end. */
    private data(config: BirdsNearbyCardConfig): Record<string, unknown> {
        const data: Record<string, unknown> = { ...config };
        for (const [key, value] of Object.entries({ ...DEFAULTS, list_rows: DEFAULT_LIST_ROWS })) {
            data[key] ??= value;
        }
        return data;
    }

    private valueChanged(event: CustomEvent<{ value: BirdsNearbyCardConfig }>): void {
        const config: BirdsNearbyCardConfig = { ...event.detail.value };
        // An emptied icon is none, as one left out is the default.
        config.icon ??= "";
        // An empty title brings the default back, as a space is the way to have none. An emptied number means the default.
        for (const key of ["title", "list_rows"] as const) {
            if (config[key] === "" || config[key] === undefined || config[key] === null) {
                delete config[key];
            }
        }
        if (config.list_rows === DEFAULT_LIST_ROWS) {
            delete config.list_rows;
        }
        // The defaults are shown in the form but left out of the configuration, so it stays short.
        for (const [key, value] of Object.entries(DEFAULTS)) {
            if (config[key] === value) {
                delete config[key];
            }
        }
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
    }

    private text(key: string): string {
        return translate(this.language(), key);
    }

    private helper(name: string): string | undefined {
        return helperOf((key) => this.text(key), name, this.text("common.title"));
    }

    private language(): string {
        return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
    }
}

if (!customElements.get("birds-nearby-card-editor")) {
    customElements.define("birds-nearby-card-editor", BirdsNearbyCardEditor);
}

declare global {
    interface HTMLElementTagNameMap {
        "birds-nearby-card-editor": BirdsNearbyCardEditor;
    }
}
