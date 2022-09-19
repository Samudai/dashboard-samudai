import model from './config/model.json';
import { CeramicClient } from '@ceramicnetwork/http-client';
import { TileDocument } from '@ceramicnetwork/stream-tile';
import { JsonRpcSigner } from '@ethersproject/providers';
import { DID } from 'dids';
import { BigNumber, Wallet, utils } from 'ethers';
import { Ed25519Provider } from 'key-did-provider-ed25519';
import { getResolver } from 'key-did-resolver';
import { ClaimVCResponse, IVc } from 'root/@types/ceramic';

const generateMessageForEntropy = (ethereum_address: string): string => {
  return (
    'Sign this message to generate your Safient Identity for the following address \n' +
    ethereum_address +
    '\n This identity lets the application to authenticate to the Samudai \n' +
    '\n' +
    '\n' +
    'IMPORTANT: Only sign this message if you trust the application and the origin is https://samudai.xyz '
  );
};

const generateSignature = async (signer: JsonRpcSigner | Wallet) => {
  let signedText: string;
  const userAddres: string = await signer.getAddress();
  const message: string = generateMessageForEntropy(userAddres);
  signedText = await signer.signMessage(message);

  const hash: any = utils.keccak256(signedText);

  const seed: any = hash
    // @ts-ignore
    .replace('0x', '')
    // @ts-ignore
    .match(/.{2}/g)
    .map((hexNoPrefix: any) => BigNumber.from('0x' + hexNoPrefix).toNumber());
  return seed;
};

export const ceramicInit = async (
  signer: JsonRpcSigner | Wallet
): Promise<CeramicClient | null> => {
  try {
    const seed = await generateSignature(signer);
    const provider = new Ed25519Provider(seed);
    const did = new DID({ provider, resolver: getResolver() });
    await did.authenticate();
    const ceramic = new CeramicClient('https://ceramic-clay.3boxlabs.com');
    ceramic.did = did;
    return ceramic;
  } catch (err) {
    console.log(err);
    return null;
  }
};

export const claimVC = async (
  ceramic: CeramicClient,
  docId: string,
  vc: IVc
): Promise<ClaimVCResponse> => {
  try {
    if (docId === '') {
      const result = await TileDocument.create(
        ceramic,
        {
          vcs: [vc],
        },
        {
          controllers: [ceramic.did!.id],
          family: 'verifiable-credentials',
          schema: model.vcSchema,
        }
      );

      return {
        id: result.id.toString(),
        completed: true,
      };
    } else {
      const doc = await TileDocument.load(ceramic, docId);
      const vcs = await ceramic.loadStream(docId);
      console.log(doc.content);
      await doc.update(
        {
          vcs: [...vcs.content.vcs, vc], //[...doc.content.vcs, vc] fails check once while testing
        },
        {
          controllers: [ceramic.did!.id],
          schema: model.vcSchema,
          family: 'verifiable-credentials',
        }
      );

      return {
        id: docId,
        completed: true,
      };
    }
  } catch (err) {
    console.log(err);
    return {
      id: null,
      completed: false,
    };
  }
};

export const getAllVCsForMember = async (ceramic: CeramicClient, docId: string) => {
  try {
    const doc = await ceramic.loadStream(docId);
    return doc.content.vcs;
  } catch (err) {
    console.log(err);
    return [];
  }
};
