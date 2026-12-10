import { css } from "lit";

/** The card's own styles, after the shared header, scroller, line and fades. */
export const cardStyles = css`
    /* A column, so that held to a height the header and the segments stay put and the list scrolls. */
    ha-card.full {
        /* ha-card's own transition covers every property, so a change in the rows filled would animate. */
        transition: none;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        padding: 16px;
        overflow: hidden;
        font-variant-numeric: tabular-nums;
    }

    ha-card.narrow {
        padding: 12px;
        --look-pad: 12px;
    }

    /* The card slides to its new height with the fold that changes it. */
    ha-card.look-sliding {
        transition: min-height var(--ha-animation-duration-normal, 250ms) ease;
    }

    button {
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        font: inherit;
        color: inherit;
        text-align: start;
        cursor: pointer;
    }

    .message {
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        overflow-wrap: anywhere;
    }

    .list .message {
        padding: 8px 0;
    }

    /*
     * The rhythm: with the header kept 46 px for the area's name under the title, and 6 px to the segments' 28 and 6 to
     * the list, the card's parts but its list come to 1 + 16 + 46 + 6 + 28 + 6 + 16 + 1 = 120 px with ha-card's border, a
     * sections view's two rows less their last gap. A sighting is 64 px, a row and its gap, so a list of whole sightings
     * ends the card on a row's edge. Under 400 px the padding is 12 on each side, so those two gaps are 8 px more between
     * them. A theme without a border leaves 2 px over, which the rows filled take up.
     */
    .head {
        flex: none;
        height: 46px;
    }

    /* The title has the first claim on the row, and the area's name beside it only what is left. */
    .head .look-title {
        flex: 0 1 auto;
    }

    .area.beside {
        flex: 1 1 0;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: end;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .area.under {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        visibility: hidden;
    }

    /* Moved under the title where its whole text doesn't fit beside it, as measured. The one beside it stays laid out,
       hidden, so it is measured whichever is shown. */
    .head.area-under .area.beside {
        visibility: hidden;
    }

    .head.area-under .area.under {
        visibility: visible;
    }

    /* The segmented control, as on utility_cost_tracker's card. */
    .segments {
        flex: none;
        display: flex;
        height: 28px;
        box-sizing: border-box;
        border: 1px solid var(--divider-color);
        border-radius: 14px;
        overflow: hidden;
    }

    .head + .segments {
        margin-top: 6px;
    }

    ha-card.narrow .head + .segments {
        margin-top: 10px;
    }

    .segment {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        place-items: center;
        padding: 0 8px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .segment.on {
        color: var(--primary-color);
        font-weight: 500;
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }

    /* Inside the control, which clips: an outer ring would lose its sides. */
    .segment:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    /* The name and the icon lie in one cell, so the names are measured whichever is shown. */
    .segment-long,
    .segment-short {
        grid-area: 1 / 1;
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        max-width: 100%;
    }

    .segment-label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .segment b {
        flex: none;
        font-weight: 600;
        color: var(--primary-text-color);
    }

    .segment.on b {
        color: inherit;
    }

    .segment b.warn {
        color: var(--warning-color, #ffa600);
    }

    .segment-short {
        visibility: hidden;
        --mdc-icon-size: 16px;
    }

    .segment-short ha-icon {
        display: flex;
    }

    .segments.iconic .segment-long {
        visibility: hidden;
    }

    .segments.iconic .segment-short {
        visibility: visible;
    }

    /* ---- The list ---- */

    /* It reaches 6 px into the card's padding at its start too, and pads its rows back, so a lit row's rounded start
       isn't clipped. */
    .list {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 6px;
        margin-inline-start: -6px;
        padding-inline-start: 6px;
    }

    ha-card.narrow .list {
        margin-top: 10px;
    }

    /* Following its content, the list scrolls past list_rows. Held, it has what the card leaves it. */
    ha-card.follows .list {
        max-height: var(--birds-list);
    }

    /* At 12 px of padding the bar would meet a lit row's end, so everything ends 2 px earlier, as on departures-card. */
    ha-card.narrow .list {
        padding-inline-end: 6px;
    }

    ha-card.narrow .look-header,
    ha-card.narrow .look-sub,
    ha-card.narrow .segments {
        margin-inline-end: 2px;
    }

    /* The bar starts and ends where the pictures do, 8 px inside the first and last sightings. The year list's first
       panel has its edge at the list's top, so there the bar is level with it. */
    .list.sightings::-webkit-scrollbar-track {
        margin-block: 8px;
    }

    .sighting {
        position: relative;
    }

    /* 64 px whatever it holds, its rule drawn inside it, so a list of sightings keeps the rows' rhythm. */
    .row {
        position: relative;
        z-index: 0;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: 48px minmax(0, 1fr) auto 15px;
        align-items: center;
        column-gap: 12px;
        width: 100%;
        height: 64px;
    }

    .sighting + .sighting > .row {
        box-shadow: inset 0 1px var(--divider-color);
    }

    /* The lit area: 4 px past the row's content at both ends and 2 px off the rules above and under it. */
    .row::after {
        content: "";
        position: absolute;
        inset: 2px -4px;
        z-index: -1;
        border-radius: 8px;
    }

    .row:focus-visible {
        outline: none;
    }

    .row:focus-visible::after {
        outline: 2px solid var(--primary-color);
    }

    .thumbnail {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 6px;
        object-fit: cover;
        background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
        color: var(--state-icon-color);
        --mdc-icon-size: 24px;
    }

    .thumbnail ha-icon,
    .mini ha-icon,
    .line-picture ha-icon {
        display: flex;
    }

    .texts {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    /* The name keeps its whole width while it fits, and a badge after it gives way first, a thousand times sooner, down to
       its mark. Only beside marks does the name itself give way. */
    .name {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
    }

    .name-text {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
    }

    .name-text::first-letter,
    .panel-name::first-letter,
    .look-line-main.species::first-letter {
        text-transform: uppercase;
    }

    .minor {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .scientific {
        font-style: italic;
    }

    .side {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        white-space: nowrap;
    }

    .amount {
        font-size: 14px;
        line-height: 20px;
    }

    .when {
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* The times go while any text in the rows would be cut short beside them, as measured. */
    .body.no-time .clock {
        display: none;
    }

    /* A pill that shows, its status's colour on a 15 % tint of itself. */
    .badge {
        flex: 0 1000 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        box-sizing: border-box;
        padding: 0 8px;
        border-radius: 999px;
        font-size: 12px;
        line-height: 18px;
        font-weight: 400;
        font-style: normal;
        color: var(--badge);
        background: color-mix(in srgb, var(--badge) 15%, transparent);
    }

    .badge.notable {
        --badge: var(--warning-color, #ffa600);
    }

    .badge.unreviewed {
        --badge: var(--secondary-text-color);
        background: color-mix(in srgb, var(--badge) 12%, transparent);
    }

    .badge.threatened {
        flex: none;
        --badge: var(--error-color, #db4437);
    }

    .badge-mark {
        display: none;
    }

    /* Where its word doesn't fit beside the name, as measured, an 18 px mark with the word as its tooltip. */
    .badge.mark {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        padding: 0;
    }

    .badge.mark .badge-word {
        display: none;
    }

    .badge.mark ha-icon.badge-mark {
        display: flex;
        --mdc-icon-size: 13px;
    }

    /* The question mark centred on its capitals, its baseline on a whole pixel, 13 px down the mark's 18. */
    .badge.mark .badge-mark.letter {
        display: block;
        box-sizing: border-box;
        width: 18px;
        height: 18px;
        padding-top: calc(13px - 1cap);
        text-box: trim-both cap alphabetic;
        text-align: center;
        font-weight: 600;
    }

    /* The chevron's arrow is narrower than its icon, so it stands in a 15 px box that clips. */
    .chev-end {
        flex: none;
        width: 15px;
        height: 20px;
        overflow: hidden;
    }

    .chev-end > .chev {
        display: flex;
        width: 20px;
    }

    .chev {
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
        transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    }

    [aria-expanded="true"] > .chev-end > .chev {
        transform: rotate(90deg);
    }

    .fold {
        display: grid;
        grid-template-rows: 0fr;
        min-width: 0;
        transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
    }

    .fold.open {
        grid-template-rows: 1fr;
    }

    .fold-in {
        min-height: 0;
        overflow: hidden;
    }

    .detail {
        padding: 2px 0 12px;
    }

    .picture {
        display: block;
        width: 100%;
        max-height: 240px;
        object-fit: cover;
        border-radius: 8px;
    }

    .credit {
        margin-top: 4px;
        font-size: 11px;
        line-height: 15px;
        color: var(--secondary-text-color);
        overflow-wrap: anywhere;
    }

    .links {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 4px 12px;
        margin-top: 6px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .links a {
        color: var(--primary-color);
        text-decoration: none;
        border-radius: 2px;
    }

    .links a:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    /* ---- The year list's panels ---- */

    /*
     * A panel is its 52 px name row, its species at 64 px each and 2 px under them, and panels are 10 px apart, so each
     * panel adds whole rows, folded or open. The name is 17 px below the panel's top, and 17 px above the first lit row,
     * which starts 2 px inside its row. A lit row is 4 px from the panel's edges.
     */
    /* Its 8 px at the sides are inside the head and the fold, as a fold clips, and a lit row reaches 4 px into them. */
    .panel {
        padding-bottom: 2px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    .panel + .panel {
        margin-top: 10px;
    }

    .panel-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        height: 52px;
        box-sizing: border-box;
        padding: 2px 8px 0;
        border-radius: 8px;
    }

    .panel-head:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .panel-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
    }

    .pill {
        flex: none;
        font-size: 12px;
        line-height: 18px;
        padding: 0 8px;
        border-radius: 999px;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    }

    /* A folded month shows the first few of its species beside its name. */
    .folded {
        display: flex;
        min-width: 0;
        overflow: hidden;
        margin-inline-start: 2px;
    }

    .mini {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: 5px;
        object-fit: cover;
        background: color-mix(in srgb, var(--secondary-text-color) 16%, var(--card-background-color, #fff));
        color: var(--state-icon-color);
        box-shadow: 0 0 0 2px var(--card-background-color, var(--ha-card-background, #fff));
        --mdc-icon-size: 14px;
    }

    .mini + .mini {
        margin-inline-start: -4px;
    }

    .panel > .fold > .fold-in {
        padding-inline: 8px;
    }

    .panel-head > .chev-end {
        margin-inline-start: auto;
    }

    /* ---- The line ---- */

    /* Not clipped, as its popup opens under it or over it. Its texts cut themselves short. */
    ha-card.line {
        position: relative;
        box-sizing: border-box;
        height: 56px;
        overflow: visible;
    }

    /* The bird's name and, under it, where it was seen, which takes the first claim on the room as the name alone would. */
    .line-texts {
        flex: 0 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }

    .line-texts .look-line-main {
        display: block;
    }

    /* Two lines in a line of 56 px: 10 px around them rather than 12, the name on 20 px and its place on 16. */
    .look-line.placed {
        padding-block: 10px;
    }

    .look-line.placed .look-line-main {
        line-height: 20px;
    }

    .line-place {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* The date and the picture, which open the popup. They take the room the texts leave, as the rest alone did. */
    .line-tip-target {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    .line-tip-target:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    /* The tooltip's box, as the other cards' popups: the picture at its width, the name, what the bird is, and its sighting. */
    .tip {
        position: absolute;
        z-index: 3;
        right: 6px;
        top: calc(100% + 6px);
        width: min(300px, calc(100% - 12px));
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        font-size: 11px;
        line-height: 15px;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        pointer-events: none;
    }

    .tip.above {
        top: auto;
        bottom: calc(100% + 6px);
    }

    .tip[hidden] {
        display: none;
    }

    .tip.pinned {
        pointer-events: auto;
    }

    /* It scrolls when the window has too little room for it, the bar in the middle of the box's padding. */
    .tip-in {
        --look-pad: 8px;
    }

    .tip-picture {
        display: block;
        width: 100%;
        max-height: 180px;
        object-fit: cover;
        border-radius: 6px;
    }

    .tip-in .credit {
        margin-bottom: 8px;
    }

    .tip-title {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        line-height: 16px;
        font-weight: 600;
        --mdc-icon-size: 13px;
    }

    .tip-title ha-icon {
        display: flex;
        flex: none;
        color: var(--secondary-text-color);
    }

    .tip-title span::first-letter,
    .tip-text::first-letter {
        text-transform: uppercase;
    }

    .tip-text {
        color: var(--secondary-text-color);
    }

    .tip-panel {
        margin-top: 6px;
        padding: 4px 8px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    .tip-panel-name {
        font-weight: 600;
    }

    .tip-link {
        display: inline-block;
        margin-top: 6px;
        color: var(--primary-color);
        text-decoration: none;
    }

    .look-line-main.quiet {
        color: var(--secondary-text-color);
    }

    .line-picture {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        object-fit: cover;
        background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
        color: var(--state-icon-color);
        --mdc-icon-size: 20px;
    }

    @media (hover: hover) {
        .line-tip-target:hover .look-line-rest {
            color: var(--primary-text-color);
        }

        .tip-link:hover {
            text-decoration: underline;
        }

        .row:hover::after {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }

        .row:hover .chev,
        .panel-head:hover .chev {
            color: var(--primary-text-color);
        }

        .segment:not(.on):hover {
            color: var(--primary-text-color);
        }

        .links a:hover {
            text-decoration: underline;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .fold,
        .chev,
        ha-card.look-sliding {
            transition: none;
        }
    }
`;
