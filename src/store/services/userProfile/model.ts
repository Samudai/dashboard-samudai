export interface getMemberByIdResponse {
  message: string;
  data?: {
    member: member;
    socials: {
      type: string;
      url: string;
    }[];
  };
  error?: string;
}
export interface member {
  member_id: string;
  username: string;
  did: string;
  open_for_opportunity: boolean;
  captain: boolean;
  name: string;
  email: string;
  phone?: string | null;
  about?: string;
  skills?: string[];
  profile_picture?: string | null;
  discord: {
    discord_user_id: string;
    username: string;
    avatar: string;
    locale: string;
    discriminator: string;
    email: string;
    verified: boolean;
  };
  wallets: {
    wallet_id: number;
    wallet_address: string;
    chain_id: number;
    chain: string;
    default: boolean;
    network: string;
    currency: string;
    type: string;
  }[];
  created_at: string;
  updated_at: string;
}
