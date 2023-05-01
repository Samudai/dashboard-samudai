import { IPayout } from '../../types';
import React, { useState } from 'react';
import css from './payout-field.module.scss';
import ReactSelect, { StylesConfig } from 'react-select';
import { selectStyles } from 'root/constants/selectStyles';
import Input from 'ui/@form/Input/Input';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import PenIcon from 'ui/SVG/PenIcon';
import TrashIcon from 'ui/SVG/TrashIcon';
import CloseButton from 'ui/@buttons/Close/Close';
import MarkIcon from 'ui/SVG/MarkIcon';
import { ArrowDownIcon } from 'components/editor/ui/icons/arrow-down-icon';

interface PayoutFieldProps {
    controllers?: {
        onPrev?: () => void;
        onNext?: () => void;
    }
    controllersVoid?: boolean;
    payout: IPayout;
    onChange: (payout: IPayout) => void;
    onRemove: (payout: IPayout) => void;
}

const currencies = [
    { label: 'BUSD', value: 'busd' }, 
    { label: 'CFX', value: 'cfx' }, 
    { label: 'USDT', value: 'usdt' }, 
    { label: 'ETH', value: 'eth' }, 
];

const providers = [
    { label: 'Gnosis safe', value: 'gnosis' },
    { label: 'Ethereum mainnet', value: 'eth' },
];


const styles: StylesConfig<any> = {
    ...selectStyles,
    control: (base, props) => ({
        ...selectStyles.control?.(base, props),
        padding: '2px 14px',
        minHeight: 40,
        background: '#34383C',
        borderRadius: 12,
    }),
    menu: (base, props) => ({
        ...selectStyles.menu?.(base, props),
        background: '#34383C',
    }),
    option: (base, props) => ({
        ...selectStyles.option?.(base, props),
        padding: '2px 14px',
    }),
};

export const PayoutField: React.FC<PayoutFieldProps> = ({
    payout,
    controllers,
    onChange,
    onRemove,
    controllersVoid
}) => {
    const [editMode, setEditMode] = useState(!!controllers);
    const [localData, setLocalData] = useState(payout);

    const onSubmit = () => {
        onChange(localData);
        setEditMode(false);
    }

    const onCancel = () => {
        setLocalData({ ...payout });
        setEditMode(false);
    }

    const data = !!controllers ? payout : localData;
    const setData = !!controllers ? onChange : setLocalData;

    return ( 
        <div className={css.payout}>
            <ReactSelect 
                className={css.payout_provider}
                value={{ value: data.provider, label: data.provider }}
                onChange={(item: any) => setData({ ...data, provider: item.label })}
                options={providers}
                classNamePrefix="rs"
                isDisabled={!editMode}
                styles={styles}
                formatOptionLabel={(data: { label: string; value: string }) => (
                    <p className={css.payout_label}>{data.label}</p>
                )}
            />
            
            <ReactSelect 
                className={css.payout_currency}
                value={{ value: data.currency, label: data.currency }}
                onChange={(item: any) => setData({ ...data, currency: item.label })}
                options={currencies}
                classNamePrefix="rs"
                isDisabled={!editMode}
                styles={styles}
                formatOptionLabel={(data: { label: string; value: string }) => (
                    <p className={css.payout_label}>{data.label}</p>
                )}
            />

            <Input 
                className={css.payout_input}
                value={data.amount}
                onChange={ev => setData({ ...data, amount: ev.target.value })}
                disabled={!editMode}
                placeholder="Value"
            />

            {!controllers && !controllersVoid && (
                <div className={css.controls}>
                    {!editMode && (
                        <SettingsDropdown 
                            className={css.dropdown}
                        >
                            <SettingsDropdown.Item 
                                className={css.dropdown_item} 
                                onClick={setEditMode.bind(null, true)}
                            >
                                <PenIcon />
                                <span>Edit Payout</span>
                            </SettingsDropdown.Item>
                            <SettingsDropdown.Item 
                                className={css.dropdown_item} 
                                onClick={() => onRemove(payout)}
                            >
                                <TrashIcon />
                                <span>Remove Payout</span>
                            </SettingsDropdown.Item>
                        </SettingsDropdown>
                    )}
                    {editMode && (
                        <>
                            <CloseButton 
                                className={css.cancelBtn} 
                                onClick={onCancel} 
                            />
                            <button 
                                className={css.submitBtn}
                                onClick={onSubmit}
                            >
                                <MarkIcon />
                            </button>
                        </>
                    )}
                </div>
            )}

            {controllers && !controllersVoid && (
                <div className={css.controls}>
                    <div className={css.controls_column}>
                        <button
                            className={css.controllers_prevBtn}
                            disabled={controllers.onPrev === undefined}
                            onClick={controllers.onPrev}
                        >
                            <ArrowDownIcon />
                        </button>
                        <button
                            className={css.controllers_nextBtn}
                            disabled={controllers.onNext === undefined}
                            onClick={controllers.onNext}
                        >
                            <ArrowDownIcon />
                        </button>
                    </div>
                </div>
            )}
        </div> 
    );
}