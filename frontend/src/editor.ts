/**
 * The card's visual editor: the area and the layout, then the full card's title, icon, the year list's newest month and
 * the list's greatest height, which a card held to a height in a sections view has no use for. The line's icon replaces
 * its bird. The rows, height and scrollbar are set in YAML only.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { DEFAULT_LIST_ROWS, LAYOUTS, PLATFORM } from "./const";
import type { HomeAssistant } from "./hass";
import { heightStyle } from "./list-size";
import { browserLanguage, translate } from "./localize/localize";
import type { BirdsNearbyCardConfig } from "./types";

interface SchemaEntry {
    name: string;
}

const DEFAULTS: Record<string, unknown> = { layout: "full", open_latest_month: true };

function schema(config: BirdsNearbyCardConfig, text: (key: string) => string) {
    const line = config.layout === "line";
    const held = heightStyle(config, "grid") !== "";
    return [
        { name: "device", required: true, selector: { device: { filter: { integration: PLATFORM } } } },
        {
            name: "layout",
            required: true,
            selector: { select: { mode: "dropdown", options: LAYOUTS.map((value) => ({ value, label: text(`editor.layout_${value}`) })) } },
        },
        ...(line ? [] : [{ name: "title", selector: { text: {} } }]),
        { name: "icon", selector: { icon: {} } },
        ...(line
            ? []
            : [
                  { name: "open_latest_month", selector: { boolean: {} } },
                  ...(held ? [] : [{ name: "list_rows", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } }]),
              ]),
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
        // An empty title brings the default back, as a space is the way to have none. An emptied number means the default.
        for (const key of ["title", "icon", "list_rows"] as const) {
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
        const key = `editor.${name}_helper`;
        const helper = translate(this.language(), key);
        return helper === key ? undefined : helper;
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
