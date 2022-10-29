import snapshot from '@snapshot-labs/snapshot.js';
import { ethers } from 'ethers';

export const castVote = async (
  space: string,
  provider: ethers.providers.Web3Provider,
  account: string,
  proposalId: string,
  type: any,
  choice:
    | number
    | number[]
    | string
    | {
        [key: string]: number;
      },
  reason?: string
) => {
  try {
    const client = new snapshot.Client712('https://hub.snapshot.org');
    const receipt = await client.vote(provider, account, {
      space,
      proposal: proposalId,
      type: type,
      choice: choice,
      reason: reason,
    });

    return receipt;
  } catch (err) {
    console.log(err);
    return null;
  }
};
