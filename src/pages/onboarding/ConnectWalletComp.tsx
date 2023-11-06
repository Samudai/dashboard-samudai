import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';
import { useAccount, useWalletClient } from 'wagmi';
import Web3Modal from 'web3modal';
import { changeAccount, changeProvider } from 'store/features/common/slice';
import { useLoginMutation } from 'store/services/Login/login';
import { useAddMemberToDaoMutation } from 'store/services/Dao/dao';
import { useTypedDispatch } from 'hooks/useStore';
import { ceramicInit } from 'utils/ceramic/ceramic';
import { LoginComp, walletClientToSigner, PrivyLogin } from './utils';
import css from './onboarding.module.scss';
import EyeIcon from 'ui/SVG/EyeIcon';
import { samudaiLogin } from 'utils/login/samudaiLogin';
import { IconsList } from 'components/@pages/new-discovery';

const profiles = [
    'img/profiles/pp1.jpeg',
    'img/profiles/pp2.jpeg',
    'https://cdn.samudai.xyz/images/Frame%201321315308.png',
    'https://cdn.samudai.xyz/images/Frame%201321315309.png',
    'img/profiles/pp3.png',
    'img/profiles/pp4.jpeg',
    'https://cdn.samudai.xyz/images/Frame%201321315311.png',
    'img/profiles/pp5.jpeg',
];

const ConnectWalletComp: React.FC = () => {
    const { connector: activeConnector, isConnected } = useAccount();
    const { data: walletClient, isError, isLoading } = useWalletClient({ chainId: 1 });
    const dispatch = useTypedDispatch();
    const web3modal = new Web3Modal({ cacheProvider: true });
    const navigate = useNavigate();
    const inviteCode = localStorage.getItem('inviteCode');
    const { loginUtil } = samudaiLogin();

    const [login] = useLoginMutation();
    const [createMember] = useAddMemberToDaoMutation();

    const ConnectWalletHandler = async (provider: ethers.providers.Web3Provider) => {
        localStorage.removeItem('discord bot');
        try {
            const signer = provider.getSigner();
            const ceramic = await ceramicInit(signer);
            if (ceramic !== null) {
                const did = ceramic?.did?.id;
                const accounts = await signer.getAddress();
                if (ceramic.did?.id) {
                    dispatch(changeProvider({ provider: provider }));
                    dispatch(changeAccount({ account: accounts }));
                    console.log('ConnetWalletComp');
                    loginUtil(accounts, 10, did!);
                }
            }
        } catch (err) {
            console.error(err);
            navigate(`/login`);
        }
    };

    useEffect(() => {
        if (isConnected && walletClient) {
            console.log(isError, isLoading, walletClient);
            const provider = walletClient && walletClientToSigner(walletClient);
            console.log(provider);
            provider && ConnectWalletHandler(provider!);
        }
    }, [isConnected, walletClient]);

    return (
        <>
            <div className={css.connect_wrapper}>
                <div className={css.connect_title}>SIGN UP OR LOGIN</div>
                <div className={css.connect_subtitle}>Glad you’re here!</div>
                <LoginComp />
                <PrivyLogin />
                <div className={css.connect_message}>
                    <EyeIcon />
                    <span>We will never do anything without your approval.</span>
                </div>
            </div>
            <div className={css.divider} />
            <div className={css.connect_wrapper}>
                <IconsList
                    className={css.connect_footer_members}
                    values={profiles}
                    length={600}
                    maxShow={8}
                />
                <span className={css.connect_footer_text}>
                    Join 500+ others contributors and admins
                </span>
            </div>
            {/* <button className={css.connect_btn} onClick={ConnectWalletHandler}>
                        <img src="/img/onboarding/metamask.png" alt="icon" />
                        <span className={css.connect_text}>Login with Metamask</span>
                    </button> */}
        </>
    );
};

export default ConnectWalletComp;
