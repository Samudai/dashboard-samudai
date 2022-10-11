import LitJsSdk from '@lit-protocol/sdk-browser';
import axios from 'axios';
import { getAccessControls } from './helpers';

export const initLit = async (
  chain,
  typeOfGating,
  baseUrl,
  path,
  daoId,
  contractAddress = undefined,
  tokenId = undefined
) => {
  try {
    const accessControlConditions = getAccessControls(
      chain,
      typeOfGating,
      contractAddress,
      tokenId
    );

    const litNodeClient = new LitJsSdk.LitNodeClient({ alertWhenUnauthorized: false });
    litNodeClient.connect();

    const authSig = await LitJsSdk.checkAndSignAuthMessage({ chain: chain });

    const resourceId = {
      baseUrl: baseUrl,
      path: path,
      orgId: daoId,
      role: '',
      extraData: '',
    };

    await litNodeClient.saveSigningCondition({
      accessControlConditions,
      chain: chain,
      authSig,
      resourceId,
    });

    const jwt = await litNodeClient.getSignedToken({
      accessControlConditions,
      chain: 'ethereum',
      authSig,
      resourceId,
    });

    if (jwt) {
      const result = await axios.post(
        `${process.env.REACT_APP_GATEWAY}api/web3/tokengating/add`,
        {
          daoId: daoId,
          resourceId: resourceId,
          accessControlConditions: accessControlConditions[0],
        }
      );
      console.log(result.data);
    }
    return jwt;
  } catch (err) {
    console.log(err);
  }
};

export const verifyLitAccess = async (daoId) => {
  try {
    const litNodeClient = new LitJsSdk.LitNodeClient({ alertWhenUnauthorized: false });
    litNodeClient.connect();

    const result = await axios.get(
      `${process.env.REACT_APP_GATEWAY}api/web3/tokengating/get/${daoId}`
    );
    const accessControlConditions = result.data.accessControlConditions;
    const resourceId = result.data.resourceId;
    const chain = accessControlConditions.chain;

    const authSig = await LitJsSdk.checkAndSignAuthMessage({ chain: 'ethereum' });
    const jwt = await litNodeClient.getSignedToken({
      accessControlConditions: [accessControlConditions],
      chain: chain,
      authSig,
      resourceId: resourceId,
    });
    const { verfied, header, payload } = LitJsSdk.verifyToken({ jwt });
    if (
      payload.baseUrl === window.location.origin &&
      payload.path === window.location.pathname &&
      payload.orgId === daoId
    ) {
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.log(err);
  }
};
