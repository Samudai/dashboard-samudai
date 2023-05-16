export interface IPayout {
    id: string;
    provider: string;
    currency: string;
    amount: string | number; 
}

export interface IBountyPayout {
    id: string;
    position: number;
    transactions: IPayout[];
}