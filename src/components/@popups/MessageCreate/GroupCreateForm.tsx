import React, { useEffect, useState } from "react";
import useInput from "hooks/useInput";
import Button from "ui/@buttons/Button/Button";
import Input from "ui/@form/Input/Input";
import TextArea from "ui/@form/TextArea/TextArea";
import Popup from "../components/Popup/Popup";
import PopupSubtitle from "../components/PopupSubtitle/PopupSubtitle";
import PopupTitle from "../components/PopupTitle/PopupTitle";
import styles from './MessageCreate.module.scss';
import TabNavigation from "ui/TabNavigation/TabNavigation";
import useTabs from "hooks/useTabs";
import clsx from "clsx";
import Radio from "ui/@form/Radio/Radio";
import PlusIcon from "ui/SVG/PlusIcon";
import TextInput from "ui/@form/TextInput/TextInput";
import CloseIcon from "ui/SVG/CloseIcon";
import CloseButton from "ui/@buttons/Close/Close";
import { selectChatKey } from "store/features/chats/slice";
import { useTypedSelector } from 'hooks/useStore';
import { createGroup } from "components/@pages/messages/chatUtils";
import { selectAccount } from "store/features/common/slice";
import { currActiveChat, mode } from "store/features/messages/slice";
import { Mode } from "store/features/messages/state";
import Switch from "ui/Switch/Switch";
import * as Yup from 'yup';
import { useForm } from "react-hook-form";
import { ChatCreateGroupType } from "@pushprotocol/restapi/src/lib/chat";
import { yupResolver } from '@hookform/resolvers/yup';


enum GroupTypeEnum {
  PUBLIC = 'Public',
  PRIVATE = 'Private',
};

interface GroupCreateFormProps {
    onClose?: () => void;
}

const validationSchema = Yup.object().shape({
    groupName: Yup.string().required(),
    groupDescription: Yup.string().required(),
    members: Yup.array().of(Yup.string()).required(),
    groupImage: Yup.string(),
    admins: Yup.array().of(Yup.string()).required(),
    isPublic: Yup.boolean().required(),
});

const initialValues: ChatCreateGroupType = {
    groupName: '',
    groupDescription: '',
    members: [],
    groupImage: '',
    admins: [],
    isPublic: true,
};

const GroupCreateForm: React.FC<GroupCreateFormProps> = ({onClose}) => {
    const [groupType, setGroupType] = useState<GroupTypeEnum>(GroupTypeEnum.PUBLIC);
    const [wallets, setWallets] = useState<Array<{wallet: string, isAdmin: boolean}>>([]);
    const [defaultValues, setDefaultValues] = useState<ChatCreateGroupType>();

    const chatKey = useTypedSelector(selectChatKey);
    const account = useTypedSelector(selectAccount);
    const currMode = useTypedSelector(mode);
    const activeChat = useTypedSelector(currActiveChat);

    useEffect(() => {
        if (currMode === Mode.EDIT && activeChat?.groupInformation) {
            const data = activeChat.groupInformation;
            setDefaultValues({
                groupName: data.groupName,
                groupDescription: data.groupDescription || '',
                members: data.members.map(member => member.wallet.slice(7)),
                groupImage: data.groupImage || '',
                admins: data.members.filter(member => member.isAdmin).map(member => member.wallet.slice(7)),
                isPublic: data.isPublic,
            });
            setWallets(data.members);
        }
    }, [currMode, activeChat])

    console.log(defaultValues);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors }
    } = useForm<ChatCreateGroupType>({
        mode: 'all',
        defaultValues: initialValues,
        resolver: yupResolver(validationSchema),
    });

    const onSubmit = (data: ChatCreateGroupType) => {
        createGroup({...data, account: account || undefined, pgpPrivateKey: chatKey});
    }

    const description = watch('groupDescription');

    console.log(errors);

    useEffect(() => {
        defaultValues && reset(defaultValues);
    }, [defaultValues])

    useEffect(() => {
        setValue('isPublic', groupType === GroupTypeEnum.PUBLIC)
    }, [groupType])

    useEffect(() => {
        const newWallets = wallets.filter(wallet => wallet.wallet)
        const newAdmins = newWallets.filter(wallet => wallet.isAdmin === true)
        setValue('members', newWallets.map(wallet => wallet.wallet))
        setValue('admins', newAdmins.map(wallet => wallet.wallet))
    }, [wallets])

    return (
        <form onSubmit={handleSubmit(onSubmit)}> 
            <Input
                className={styles.inputTitle}
                placeholder="Group Name"
                {...register('groupName')}
            />
            <>
                <PopupSubtitle className={styles.subtitle} text="Group Description" />
                <TextArea
                    value={description}
                    placeholder="Enter description."
                    className={styles.textArea}
                    onChange={(e) => setValue('groupDescription', e.target.value)}
                />
            </>
            <>
                <PopupSubtitle className={styles.subtitle} text="Group Type" />
                <ul className={styles.type}>
                    {Object.values(GroupTypeEnum).map((type) => (
                    <li
                        className={clsx(
                            styles.typeItem,
                            type === groupType && styles.typeItemActive
                        )}
                        onClick={() => setGroupType(type)}
                        key={type}
                    >
                        <Radio checked={type === groupType} className={styles.typeRadio} />
                        <p className={styles.typeName}>{type}</p>
                    </li>
                    ))}
                </ul>
            </>
            <>
                <PopupSubtitle className={styles.subtitle} text="Group Members" />
                {
                    wallets.map((wallet, index) => (
                        <div className={styles.addWallet}>
                            <Input
                                value={wallets[index].wallet}
                                placeholder="Enter Wallet Address"
                                onChange={(e) => setWallets((wallets) => {
                                    const newWallets = [...wallets];
                                    newWallets[index].wallet = e.target.value;
                                    return newWallets
                                })}
                            />
                            <div className={styles.switchContainer}>
                                <PopupSubtitle className={styles.isAdmin} text="Admin" />
                                <Switch
                                    className={styles.switch}
                                    active={wallets[index].isAdmin}
                                    onClick={() => setWallets((wallets) => {
                                        const newWallets = [...wallets];
                                        newWallets[index].isAdmin = !newWallets[index].isAdmin;
                                        return newWallets;
                                    })}
                                />
                            </div>
                            <CloseButton
                                className={styles.removeBtn}
                                onClick={() => setWallets((wallets) => {
                                    const newWallets = [...wallets];
                                    newWallets.splice(index, 1);
                                    return newWallets;
                                })}
                            />
                        </div>
                    ))
                }
                <Button
                    color="green"
                    onClick={() => setWallets((wallets) => [...wallets, {wallet: '', isAdmin: false}])}
                    className={styles.addBtn}
                >
                    <PlusIcon />
                    <span>Add Wallet</span>
                </Button>
            </>
            <Button color="orange" className={styles.submit} type="submit">
                <span>{currMode === Mode.EDIT ? 'Update Group' : 'Create Group'}</span>
            </Button>
        </form>
    );
}

export default GroupCreateForm;