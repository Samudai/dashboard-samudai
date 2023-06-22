import { IPayout } from "../types";

export const totalPayout = (payout: IPayout[]) => {
    const total: Record<string, number> = {};

    for(let { currency, amount } of payout) {
        let value = total[currency.name] || 0;
        total[currency.name] = value + (+amount || 0);
    }

    return total;
}