import { v4 as uuidv4 } from 'uuid';

export const createPayoutDef = () => ({
    id: uuidv4(),
    amount: 0,
    currency: 'USDT',
    provider: 'Gnosis Safe',
});
