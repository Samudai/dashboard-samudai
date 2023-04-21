import React, { useState } from 'react';
import ReactSelect, { StylesConfig } from 'react-select';
import { IPayout, ITransaction } from '../..';
import { selectStyles } from 'root/constants/selectStyles';
import css from './payout-data.module.scss';
import Input from 'ui/@form/Input/Input';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import PenIcon from 'ui/SVG/PenIcon';
import TrashIcon from 'ui/SVG/TrashIcon';
import CloseButton from 'ui/@buttons/Close/Close';
import MarkIcon from 'ui/SVG/MarkIcon';

interface PayoutDataProps {
    data: ITransaction;
    onChange: (data: ITransaction) => void;
    onRemove: () => void;
}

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

export const PayoutData: React.FC<PayoutDataProps> = ({ data, onRemove, onChange }) => {
    const [localData, setLocalData] = useState(data);
    const [editMode, setEditMode] = useState(false);

    const onSubmit = () => {
        onChange(localData);
        setEditMode(false);
    }

    const onCancel = () => {
        setLocalData({ ...data });
        setEditMode(false);
    }

    return (
        <div className={css.data}>
            <ReactSelect
                className={css.data_provider}
                options={[
                    { label: 'Gnosis Safe', value: 'gnosis-safe' },
                    { label: 'Blockdaemon', value: 'Blockdaemon' },
                    { label: 'Chainstack', value: 'Chainstack' },
                ]}
                value={{ value: localData.provider, label: localData.provider }}
                classNamePrefix="rs"
                onChange={(item: any) => setLocalData({ ...localData, provider: item.label })}
                styles={styles}
                formatOptionLabel={(data: { label: string; value: string }) => (
                    <p className={css.data_label}>{data.label}</p>
                )}
                isDisabled={!editMode}
            />

            <ReactSelect
                className={css.data_currency}
                options={[
                    { label: 'USDT', value: 'usdt' },
                    { label: 'CFX', value: 'cfx' },
                    { label: 'BUSD', value: 'busd' },
                ]}
                value={{ value: localData.currency, label: localData.currency }}
                classNamePrefix="rs"
                onChange={(item: any) => setLocalData({ ...localData, currency: item.label })}
                styles={styles}
                formatOptionLabel={(data: { label: string; value: string }) => (
                    <p className={css.data_label}>{data.label}</p>
                )}
                isDisabled={!editMode}
            />

            <Input 
                className={css.data_input}
                value={localData.ammount}
                onChange={(ev) => setLocalData({ ...localData, ammount: ev.target.value })}
                disabled={!editMode}
            />

            <div className={css.data_controls}>
                {!editMode && (
                    <SettingsDropdown className={css.data_dropdown}>
                        <SettingsDropdown.Item 
                            className={css.data_dropdown_item} 
                            onClick={setEditMode.bind(null, true)}
                        >
                            <PenIcon />
                            <span>Edit Payout</span>
                        </SettingsDropdown.Item>
                        <SettingsDropdown.Item 
                            className={css.data_dropdown_item} 
                            onClick={onRemove}
                        >
                            <TrashIcon />
                            <span>Remove Payout</span>
                        </SettingsDropdown.Item>
                    </SettingsDropdown>
                )}
                {editMode && (
                    <>
                        <CloseButton 
                            className={css.data_cancelBtn} 
                            onClick={onCancel} 
                        />
                        <button 
                            className={css.data_submitBtn}
                            onClick={onSubmit}
                        >
                            <MarkIcon />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};
