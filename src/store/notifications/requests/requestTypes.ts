export interface UserRequestSlice {
  data: RequestData[];
  loading: boolean;
}
export interface RequestData {
  idx: number;
  user: {
    img: string;
    name: string;
  }
  timestamp: string;
  text: string;
}
