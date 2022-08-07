const data: iPaymentData[] = Array.from({ length: 14 }).map((_, id) => ({
  id: (id + 1),
  user: {
    id: 'alenawilliams01',
    name: 'Alena Williams',
  },
  provider: {
    name: 'Gnosis',
    img: '/img/providers/gnosis.svg',
  },
  date: Date.now() * ((100 - Math.random()) / 100),
  amount: 25 + (Math.random() * 2000),
  currency: 'USDT',
  status: Math.random() > 0.5 ? 'delivered' : 'pay',
}));

export interface iPaymentData {
  id: number;
  user: {
    id: string;
    name: string;
  };
  provider: {
    name: string;
    img: string;
  };
  date: number;
  amount: number;
  currency: string;
  status: 'delivered' | 'pay';
}

export default data;
