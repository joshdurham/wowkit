// How often a tick looks at the game, in and out of a fight (General tab, Performance): quicker reminders cost more CPU.
// In milliseconds, in steps of the clock's 50, so a slider's every value is a time the clock can keep.

/** A setting of how often the reminders are updated: its range and default, in milliseconds. */
export interface UpdateRate {
    min: number;
    max: number;
    defaultValue: number;
}

/** The clock of the ticks, and the step of the sliders, in milliseconds. */
export const UPDATE_STEP_MS = 50;

export const UPDATE_RATES = {
    inCombatUpdateMs: { min: 100, max: 1000, defaultValue: 250 },
    outOfCombatUpdateMs: { min: 100, max: 2000, defaultValue: 500 },
} satisfies { [key: string]: UpdateRate };

/** The time set, on a step of the clock and within its range; the default when it is not a number. */
export function findUpdateMs(value: unknown, rate: UpdateRate): number {
    const ms = tonumber(value);
    if (ms === undefined) return rate.defaultValue;
    const stepped = math.floor(ms / UPDATE_STEP_MS + 0.5) * UPDATE_STEP_MS;
    return math.min(rate.max, math.max(rate.min, stepped));
}
