export interface IVc {
  issuer: string;
  receiver: string;
  dao: string;
  task: string;
  status: string;
}

export interface ClaimVCResponse {
  id: string | null;
  completed: boolean;
}
