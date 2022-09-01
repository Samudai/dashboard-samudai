export interface IPaymentProvider {
  id: string;
  icon: string;
  name: string;
  address: string;
}

export interface IPaymentWallet {
  id: string;
  icon: string;
  name: string;
  address: string;
}

export interface IPaymentCurrency {
  id: string;
  currency: string;
}

export interface IPayment {
  id: string;
  user: {
    id: string;
    name: string;
  };
  provider: IPaymentProvider;
  amount: number;
  currency: IPaymentCurrency;
  status: 'delivered' | 'pay';
  updated_at: string;
  created_at: string;
}
