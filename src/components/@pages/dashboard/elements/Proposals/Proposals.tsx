import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProposalsDetails from '../../popups/Proposal/ProposalsDetails';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { Snapshot } from '@samudai_xyz/web3-sdk';
import { selectAccessList, selectActiveDao, selectProvider } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import ProposalsPopup from 'components/@pages/dashboard/popups/Proposal/ProposalsPopup';
import ConnectSnapshot from 'components/@pages/settings/connects/ConnectSnapshot';
import styles1 from 'components/@pages/settings/styles/IntegrationsConnectItem.module.scss';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Button from 'ui/@buttons/Button/Button';
import { toast } from 'utils/toast';
import ProposalView from './ProposalView';
import '../../styles/Proposals.scss';
import styles from '../../styles/Reviews.module.scss';

const Proposals: React.FC = () => {
    const proposalsPopup = usePopup();
    const connectSnapshot = usePopup();
    const detailsPopup = usePopup();
    const [getDao] = useLazyGetDaoQuery();
    const { daoid } = useParams();
    const activeDAO = useTypedSelector(selectActiveDao);
    const providerEth = useTypedSelector(selectProvider);
    const [selectedProposal, setSelectedProposal] = useState<any>(null);
    const access =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;

    const [data, setData] = useState<any[]>([]);
    const [loading1, setLoading1] = useState(true);

    const fetchData = async function () {
        setLoading1(true);
        let chainId: number = await providerEth!.getNetwork().then((network) => network.chainId);

        const localData = localStorage.getItem('signUp');
        const parsedData = !!localData && JSON.parse(localData);
        const member_id = !!parsedData && parsedData.member_id;
        const response = await getDao(member_id).unwrap();
        const daoData = response?.data?.find((val) => val.dao_id === daoid);
        const snap = new Snapshot(daoData?.snapshot || '');
        localStorage.setItem('daoData', daoData?.snapshot!);
        const recentVal = await snap.getRecentProposals();
        setData(recentVal.data.proposals);
        setLoading1(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleView = (item: any) => {
        setSelectedProposal(item);
        detailsPopup.open();
    };

    return (
        <React.Fragment>
            <Block className="proposals orange-scrollbar">
                <Block.Header className="proposals__header">
                    <Block.Title>Recent Proposals</Block.Title>
                </Block.Header>
                {/* <div className="prop-empty">
                    <img 
                        className="prop-empty__img" 
                        src="/img/poll.svg" 
                        alt="snapshot" 
                    />

                    <p className="prop-empty__text">
                      <span>You have no recent proposals.</span>
                      <span>Connect your Snapshot.</span>
                    </p>

                    <Button 
                        className="prop-empty__connectBtn"
                        color="orange-outlined"
                    >
                        <span>Connect Snapshot</span>
                    </Button>
                </div> */}
                {data.length > 0 && !loading1 ? (
                    <ul className="orange-scrollbar ul">
                        {data.map((item, index) => {
                            return (
                                <ProposalView
                                    key={index}
                                    title={`${item.title}`}
                                    status={
                                        item.state === 'pending'
                                            ? 'Pending'
                                            : item.state === 'closed'
                                            ? 'Closed'
                                            : item.state === 'active'
                                            ? 'Active'
                                            : item.state
                                    }
                                    onDetails={() => handleView(item)}
                                />
                            );
                        })}
                    </ul>
                ) : !access && data.length === 0 ? (
                    <div
                        style={{
                            marginTop: '20px',
                            color: '#fdc087',
                            padding: '90px 0',
                            textAlign: 'center',
                        }}
                    >
                        <span>No Proposals to fetch</span>
                    </div>
                ) : access ? (
                    <button className={styles.reviewsPreviewBtn} onClick={connectSnapshot.open}>
                        <span>Connect Snapshot</span>
                    </button>
                ) : (
                    <button
                        className={styles.reviewsPreviewBtn}
                        onClick={() =>
                            toast(
                                'Attention',
                                5000,
                                'Access Error',
                                `You don't have access to edit this page. Please contact the Admin to edit or give you access`
                            )()
                        }
                    >
                        <span>Contact Admin to connect Snapshot</span>
                    </button>
                )}
            </Block>
            <ProposalsPopup
                active={proposalsPopup.active}
                onClose={proposalsPopup.close}
                data={data.length > 0 ? data : []}
            />
            <PopupBox active={connectSnapshot.active} onClose={connectSnapshot.close}>
                <Popup className={styles1.popup}>
                    <ConnectSnapshot fetch1={fetchData} onCloseModal={connectSnapshot.close} />
                </Popup>
            </PopupBox>
            <PopupBox active={detailsPopup.active} onClose={detailsPopup.close}>
                <ProposalsDetails
                    createAvailable={false}
                    onClose={detailsPopup.close}
                    data={selectedProposal}
                />
            </PopupBox>
        </React.Fragment>
    );
};

export default Proposals;
