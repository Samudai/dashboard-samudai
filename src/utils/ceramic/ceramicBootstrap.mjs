import { CeramicClient } from '@ceramicnetwork/http-client';
import { TileDocument } from '@ceramicnetwork/stream-tile';
import { DID } from 'dids';
import { Ed25519Provider } from 'key-did-provider-ed25519';
import { getResolver } from 'key-did-resolver';
import { fromString } from 'uint8arrays';
import { writeFile } from 'fs/promises';

const bootStrap = async () => {
  // The key must be provided as an environment variable
  const seed = new Uint8Array([
    173, 225, 253, 169, 141, 67, 152, 38, 76, 148, 48, 93, 9, 65, 178, 154, 130, 248, 170,
    6, 41, 173, 167, 132, 244, 158, 195, 64, 38, 192, 236, 171,
  ]);
  // Create and authenticate the DID
  const did = new DID({
    provider: new Ed25519Provider(seed),
    resolver: getResolver(),
  });
  await did.authenticate();

  // Connect to the local Ceramic node
  const ceramic = new CeramicClient('https://ceramic-clay.3boxlabs.com');
  ceramic.did = did;

  const vcSchemaId = {
    $schema: 'http://json-schema.org/draft-07/schema#',
    title: 'VerificationCredential',
    type: 'object',
    properties: {
      vcs: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            issuer: {
              type: 'string',
              description: 'The issuer of the credential',
              title: 'Issuer',
            },
            receiver: {
              type: 'string',
              description: 'The receiver of the credential',
              title: 'Receiver',
            },
            dao: {
              type: 'string',
              description: 'The dao of the credential',
              title: 'Dao',
            },
            task: {
              type: 'string',
              description: 'The task of the credential',
              title: 'Task',
            },
            status: {
              type: 'string',
              description: 'The status of the credential',
              title: 'Status',
            },
          },
        },
      },
    },
  };

  const metaData = {
    controllers: [ceramic.did.id],
  };

  const vcSchema = await TileDocument.create(ceramic, vcSchemaId, metaData);
  console.log(vcSchema.commitId.toString());
  const data = {
    vcSchema: vcSchema.commitId.toString(),
  };
  await writeFile('./model.json', JSON.stringify(data));
};

bootStrap();
