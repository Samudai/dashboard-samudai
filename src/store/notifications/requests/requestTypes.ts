export interface UserRequestSlice {
  data: UserRequest[];
  loading: boolean;
}
export interface UserRequest {
  idx: number;
  user: {
    img: string;
    name: string;
  }
  timestamp: string;
  text: string;
}
