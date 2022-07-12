export interface TransactionSliceState {
  data: TransactionData[];
  loading: boolean;
}

export interface TransactionData {
  idx: number;
  name: string;
  datestamp: string;
  amount: number;
  status: "pending";
}

// export interface TransactionData {
//   idx: string;
//   name: string;
//   img: string;
//   text: string;
//   links: string[];
//   hashTags: string[];
//   date: string[];
//   verified: boolean;
//   comments: number;
//   shared: number;
//   likes: number;
// }