import model from './model.json';
import { CeramicClient } from '@ceramicnetwork/http-client';
import { TileDocument } from '@ceramicnetwork/stream-tile';
import { DID } from 'dids';
import { doc } from 'prettier';
import { IVerifiableCredential } from 'root/@types/verifiableCred';

export const claimVC = async (
  ceramic: CeramicClient,
  streamId: string | null,
  verifiableCredential: IVerifiableCredential
) => {
  try {
    if (!streamId) {
      const result = await TileDocument.create(
        ceramic,
        {
          verifiableCredentials: [verifiableCredential],
        },
        {
          controllers: [ceramic.did!.id],
          family: 'verifiableCredentials',
          schema: model.vcSchema,
        }
      );

      return result.id.toString();
    } else {
      const stream = await TileDocument.load(ceramic, streamId);
      const verifiableCredentials = await ceramic.loadStream(streamId);

      await stream.update(
        {
          verifiableCredentials: [
            ...verifiableCredentials.content.verifiableCredentials,
            verifiableCredential,
          ],
        },
        {
          controllers: [ceramic.did!.id],
          family: 'verifiableCredentials',
          schema: model.vcSchema,
        }
      );
    }
  } catch (err) {
    console.log(err);
  }
};

export const getVerifiableCredentials = async (
  ceramic: CeramicClient,
  streamId: string | null
) => {
  try {
    if (streamId) {
      const verifiableCredentials = await ceramic.loadStream(streamId);
      return verifiableCredentials.content.verifiableCredentials;
    }
    return [];
  } catch (err) {
    console.log(err);
  }
};
