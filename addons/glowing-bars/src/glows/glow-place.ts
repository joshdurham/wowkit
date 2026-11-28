// Where a glow goes, by the Glow on of its row (the Advanced view of the table): the action bars and the icons of the
// Cooldown Manager's windows that glow (Both, the default), the bars alone, or the icons alone. Alone, the icons glow in every
// window on the screen, whether it glows otherwise or not: the player asked for them.
import type { GlowPlace } from "../settings/settings.interface";

/** What a glow does with its place: whether it goes on the action buttons, and on which icons of the Cooldown Manager. */
export interface GlowTargets {
    isOnBars: boolean;
    /** The icons: none, those of the windows that glow (true), or those of every window on the screen ("allIcons"). */
    extraTargets: boolean | "allIcons";
}

/** The targets of a glow of this place; a type that never glows on the icons (`isOnIcons` false) keeps to the bars. */
export function findGlowTargets(glowOn: GlowPlace | undefined, isOnIcons = true): GlowTargets {
    if (!isOnIcons || glowOn === "bars") return { isOnBars: true, extraTargets: false };
    if (glowOn === "icons") return { isOnBars: false, extraTargets: "allIcons" };
    return { isOnBars: true, extraTargets: true };
}
