import React, { useEffect, useRef, useState } from 'react';
import ReactPaginate from 'react-paginate';
import { useParams } from 'react-router-dom';
import { ProviderDetails } from './model/model';
import AddProvider from './popups/AddProvider';
import { Provider } from '@samudai_xyz/gateway-consumer-types';
import { mockup_providers } from 'root/mockup/payments';
import { selectActiveDao } from 'store/features/common/slice';
import {
    addProvider as addProviderDispatch,
    providerList,
} from 'store/features/payments/paymentsSlice';
import {
    useAddProviderMutation,
    useGetProviderQuery,
    useUpdateProviderMutation,
} from 'store/services/payments/payments';
import {
    useChangeDefaultMutation,
    useDeleteProviderMutation,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import styles1 from 'components/@pages/dashboard/elements/Reviews/styles/ReviewPopup.module.scss';
import ChangeAddress from 'components/@pages/payments/popups/ChangeAddress';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import styles from 'components/UserProfile/styles/UserControls.module.scss';
import Button from 'ui/@buttons/Button/Button';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import CopyIcon from 'ui/SVG/CopyIcon';
import LinkIcon from 'ui/SVG/LinkIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import Hint from 'ui/hint/hint';
import { cutText } from 'utils/format';
import { toast } from 'utils/toast';
import { IPaymentProvider } from 'utils/types/Payments';
import { getMemberId } from 'utils/utils';
import './styles/PaymentsProviders.scss';

const PaymentsProviders: React.FC = () => {
    const dispatch = useTypedDispatch();
    const { daoid } = useParams();
    const addProvider = usePopup();
    const changeAddress = usePopup();

    const [changeDefault, { isLoading: providerLoader2 }] = useChangeDefaultMutation();
    const [selectedProvider, setSelectedProvider] = useState<ProviderDetails>(
        {} as ProviderDetails
    );

    const [deleteProvider, { isLoading: providerLoader1 }] = useDeleteProviderMutation();
    const providers = useTypedSelector(providerList);
    const activeDao = useTypedSelector(selectActiveDao);
    const [addProviderApi, { isSuccess, isLoading: providerLoader3 }] = useAddProviderMutation();
    const mainProvider = (providers: Provider[]) =>
        providers.filter((item) => item.is_default === true)[0];
    const [main, setMain] = useState<Provider>({} as Provider);
    const [data, setData] = useState<Provider[]>([]);
    const [is_default, setIs_default] = useState<boolean>(false);
    const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);

    const [page, setPage] = useState(0);
    const MAX_ELEMENTS_PER_PAGE = 4;
    const [COUNT_SHOW_PAGES, SET_COUNT_SHOW_PAGES] = useState(
        Math.ceil(data?.length / MAX_ELEMENTS_PER_PAGE)
    );
    const handleNavPage = (next: number) => {
        let nextPage = page + next;
        if (nextPage <= 0 || nextPage >= COUNT_SHOW_PAGES) return;

        if (nextPage !== 0) {
            setPage(nextPage);
        }
    };

    const handleChangePage = (page?: number) => {
        if (page !== undefined) {
            setPage(page);
        }
    };

    const handleAddProvider = (provider: {
        provider_type: string;
        chain_id: number;
        address: string;
        name: string;
    }) => {
        setIsDataLoaded(false);
        const payload = {
            ...provider,
            dao_id: activeDao!,
            created_by: getMemberId(),
            is_default: providers.length === 0,
        };
        addProviderApi({ provider: payload })
            .unwrap()
            .then((res) => {
                console.log(res);
            })
            .catch((err) => {
                console.log(err);
            });
        // dispatch(providerList(res));
        // setData([...data, provider]);
    };

    const handleCopyToClipboard = (address: string) => {
        navigator.clipboard.writeText(address);
        return toast('Success', 2000, 'Wallet Address Copied', '')();
    };
    useEffect(() => {
        setData(providers);
        setMain(mainProvider(providers));
        setIsDataLoaded(true);
    }, [providers, activeDao]);

    return (
        <React.Fragment>
            <div
                className="payments-desk payments-desk_providers"
                data-analytics-parent="payments_provider"
            >
                <div className="payments-desk__header">
                    <h3 className="payments-desk__header-title">Added Providers</h3>
                    <Button
                        className="payments-desk__header-btn"
                        onClick={addProvider.open}
                        data-analytics-click="add_provider_button"
                    >
                        <PlusIcon />
                        <span>Add Provider</span>
                    </Button>
                </div>
                <ul className="payments-desk__list">
                    {providerLoader1 || providerLoader2 || providerLoader3 || !isDataLoaded ? (
                        <Loader />
                    ) : (
                        data
                            .slice(
                                page * MAX_ELEMENTS_PER_PAGE,
                                page * MAX_ELEMENTS_PER_PAGE + MAX_ELEMENTS_PER_PAGE
                            )
                            .map((item) => (
                                <li
                                    className="payments-desk__item"
                                    key={item.id}
                                    data-analytics-parent={'payments_provider_' + item.provider_id}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            width: '100%',
                                        }}
                                    >
                                        <div className="payments-desk__label">
                                            {/* <div className="payments-desk__icon">
                      <img src={'/img/providers/gnosis.svg'} alt="provider" />
                    </div> */}
                                            <p className="payments-desk__name">
                                                {cutText(item.name, 15)}
                                            </p>
                                        </div>
                                        <div
                                            className="payments-desk__settings"
                                            data-analytics-parent={
                                                'provider_dropdown_' + item.provider_id
                                            }
                                        >
                                            <SettingsDropdown className="payments-desk__settings-dropdown">
                                                <SettingsDropdown.Item
                                                    className="payments-desk__settings-item"
                                                    data-analytics-click="toggle_default"
                                                >
                                                    <span>Default</span>
                                                    <div
                                                        onClick={() => {
                                                            changeDefault({
                                                                providerId: item.id!,
                                                                daoId: daoid!,
                                                            });
                                                        }}
                                                    >
                                                        <Switch
                                                            className="payments-desk__settings-switch"
                                                            active={main?.id === item.id}
                                                        />
                                                    </div>
                                                </SettingsDropdown.Item>
                                                <SettingsDropdown.Item
                                                    className="payments-desk__settings-item"
                                                    data-analytics-click="delete_provider"
                                                >
                                                    <span
                                                        onClick={() =>
                                                            deleteProvider(item.id!.toString())
                                                                .unwrap()
                                                                .then((res) => console.log(res))
                                                                .catch((err) => console.error(err))
                                                        }
                                                        style={{ cursor: 'pointer' }}
                                                    >
                                                        Delete Provider
                                                    </span>
                                                </SettingsDropdown.Item>
                                                <SettingsDropdown.Item
                                                    className="payments-desk__settings-item"
                                                    data-analytics-click="change_address"
                                                >
                                                    <span
                                                        style={{ cursor: 'pointer' }}
                                                        onClick={() => {
                                                            setIs_default(main?.id === item.id);
                                                            setSelectedProvider({
                                                                name: item.name,
                                                                address: item.address,
                                                                id: item.id!,
                                                                chain_id: item.chain_id,
                                                                provider_type: item.provider_type,
                                                            });
                                                            changeAddress.open();
                                                        }}
                                                    >
                                                        Change address
                                                    </span>
                                                </SettingsDropdown.Item>
                                            </SettingsDropdown>
                                        </div>
                                    </div>
                                    <Hint
                                        text={item.address}
                                        className="payments-desk__hint"
                                        maxWidth={600}
                                        margin={2}
                                    >
                                        <button
                                            className="payments-desk__address"
                                            onClick={() => handleCopyToClipboard(item.address)}
                                            data-analytics-click="payments_desk_address_copy"
                                        >
                                            <CopyIcon />
                                            <span>
                                                {item.address.slice(0, 5) +
                                                    '...' +
                                                    item.address.slice(63)}
                                            </span>
                                        </button>
                                    </Hint>

                                    <div className="payments-desk__settings">
                                        <SettingsDropdown className="payments-desk__settings-dropdown">
                                            <SettingsDropdown.Item className="payments-desk__settings-item">
                                                <span>Default</span>
                                                <div
                                                    onClick={() => {
                                                        changeDefault({
                                                            providerId: item.id!,
                                                            daoId: activeDao!,
                                                        });
                                                    }}
                                                >
                                                    <Switch
                                                        className="payments-desk__settings-switch"
                                                        active={main?.id === item.id}
                                                    />
                                                </div>
                                            </SettingsDropdown.Item>
                                            <SettingsDropdown.Item className="payments-desk__settings-item">
                                                <span
                                                    onClick={() =>
                                                        deleteProvider(item.id!.toString())
                                                            .unwrap()
                                                            .then((res) => console.log(res))
                                                            .catch((err) => console.error(err))
                                                    }
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    Delete Provider
                                                </span>
                                            </SettingsDropdown.Item>
                                            <SettingsDropdown.Item className="payments-desk__settings-item">
                                                <span
                                                    style={{ cursor: 'pointer' }}
                                                    onClick={() => {
                                                        setIs_default(main?.id === item.id);
                                                        setSelectedProvider({
                                                            name: item.name,
                                                            address: item.address,
                                                            id: item.id!,
                                                            chain_id: item.chain_id,
                                                            provider_type: item.provider_type,
                                                        });
                                                        changeAddress.open();
                                                    }}
                                                >
                                                    Change address
                                                </span>
                                            </SettingsDropdown.Item>
                                        </SettingsDropdown>
                                    </div>
                                </li>
                            ))
                    )}
                </ul>
                {data.length > MAX_ELEMENTS_PER_PAGE && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <ReactPaginate
                            className={styles1.paginate}
                            pageClassName={styles1.paginatePage}
                            activeClassName={styles1.paginatePageActive}
                            pageCount={Math.ceil(data?.length / MAX_ELEMENTS_PER_PAGE)}
                            forcePage={page}
                            marginPagesDisplayed={0}
                            pageRangeDisplayed={Math.ceil(data?.length / MAX_ELEMENTS_PER_PAGE)}
                            breakLabel={false}
                            onClick={({ nextSelectedPage }) => handleChangePage(nextSelectedPage)}
                            previousLabel={<NavButton onClick={() => handleNavPage(-1)} />}
                            nextLabel={
                                <NavButton variant="next" onClick={() => handleNavPage(1)} />
                            }
                        />
                    </div>
                )}
            </div>
            <PopupBox active={addProvider.active} onClose={addProvider.close}>
                <AddProvider onSubmit={handleAddProvider} onClose={addProvider.close} />
            </PopupBox>
            <PopupBox active={changeAddress.active} onClose={changeAddress.close}>
                <ChangeAddress
                    onClose={changeAddress.close}
                    selectedProvider={selectedProvider}
                    is_default={is_default}
                />
            </PopupBox>
        </React.Fragment>
    );
};

export default PaymentsProviders;
