import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseEnv } from "node:util";

export type PlanId = "noEntry" | "essential" | "professional";

export type PlanPrice = {
    standard: number;
    current: number;
    discount: number;
    monthly: number | null;
};

export type Pricing = Record<PlanId, PlanPrice>;

const defaults = parseEnv(readFileSync(join(process.cwd(), ".env.example"), "utf8"));

function readValue(key: string) {
    return process.env[key]?.trim() || defaults[key];
}

function readAmount(key: string) {
    const value = Number(readValue(key));
    return Number.isFinite(value) && value >= 0 ? value : Number(defaults[key]);
}

export function getPricing(): Pricing {
    const promotionEnabled = readValue("PRICING_PROMOTION_ENABLED")?.toLowerCase() === "true";

    function planPrice(prefix: string, withMonthlyFee: boolean): PlanPrice {
        const standard = readAmount(`${prefix}_STANDARD`);
        const promotional = readAmount(`${prefix}_PROMOTIONAL`);
        const current = promotionEnabled && promotional < standard ? promotional : standard;

        return {
            standard,
            current,
            discount: standard > 0 ? (standard - current) / standard : 0,
            monthly: withMonthlyFee ? readAmount(`${prefix}_MONTHLY`) : null,
        };
    }

    return {
        noEntry: planPrice("PRICING_NO_ENTRY", false),
        essential: planPrice("PRICING_ESSENTIAL", true),
        professional: planPrice("PRICING_PROFESSIONAL", true),
    };
}
