import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { AnswerType, GetFormDataItemType, getFormDataItem } from './utils/createFormData';
import { FormEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectActiveDao } from 'store/features/common/slice';
import {
    useCreateResponseMutation,
    useLazyGetFormQuery,
    useUpdateFormMutation,
} from 'store/services/Dashboard/dashboard';
import { useTypedSelector } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import UpdateFormItem from './UpdateFormItem';
import styles from './styles/CreateForm.module.scss';

interface CreateFormProps {
    onClose?: () => void;
    retreivedData: GetFormDataItemType[];
    form_id: string;
    isResponse?: boolean;
    account?: string;
    daoid?: string;
    editFormClick?: () => Promise<void>;
    type?: FormEnums.FormType;
}

const MAX_QUESTIONS_LENGTH = 10;

const UpdateForm: React.FC<CreateFormProps> = ({
    onClose,
    retreivedData,
    form_id,
    isResponse,
    account,
    daoid,
    editFormClick,
    type,
}) => {
    const navigate = useNavigate();
    const [load, setLoad] = useState(false);
    const [data, setData] = useState<GetFormDataItemType[]>([getFormDataItem(1, AnswerType.TEXT)]);

    useEffect(() => {
        if ((retreivedData || []).length) {
            setData(retreivedData);
        }
    }, []);

    const [updateForm] = useUpdateFormMutation();
    const [createResponse] = useCreateResponseMutation();
    const activeDAO = useTypedSelector(selectActiveDao);
    const [getForm] = useLazyGetFormQuery();

    const handleAddItem = (type: AnswerType) => {
        if (data.length < MAX_QUESTIONS_LENGTH) {
            setData([...data, getFormDataItem(data.length + 1, type)]);
        }
    };

    const handleRemoveItem = (id: number) => {
        setData(
            data.filter((item) => item.id !== id).map((item, idx) => ({ ...item, id: idx + 1 }))
        );
    };

    const handleChangeItem = (id: number, newData: GetFormDataItemType) => {
        setData(data.map((item) => (item.id === id ? newData : item)));
    };
    const toastCall = (message: string) => {
        toast('Failure', 5000, 'Something went wrong', message)();
    };

    const handlePublish = async () => {
        if (data.length === 0) {
            toastCall('Please add at least one question');
            return;
        }
        if (data.some((item) => item.question === '')) {
            toastCall('Please fill all questions');
            return;
        }
        const optionsValid = data.every((item) => {
            if (item.type !== 'Text' && item.type !== AnswerType.ATTACHMENT)
                return item.options.length > 0;
            return true;
        });

        if (!optionsValid) {
            toastCall('Please fill all options');
            return;
        }
        const payload = {
            form: {
                dao_id: activeDAO,
                form_id: form_id,
                type: type || FormEnums.FormType.DEAL,
                questions: data.map((item) => ({
                    question: item.question,
                    type:
                        item.type === AnswerType.TEXT
                            ? FormEnums.QuestionType.TEXT
                            : item.type === AnswerType.SINGLE_SELECT
                            ? FormEnums.QuestionType.SELECT
                            : item.type === AnswerType.MULTI_SELECT
                            ? FormEnums.QuestionType.MULTISELECT
                            : FormEnums.QuestionType.ATTACHMENT,
                    select: item.options.map((item) => item.value),
                })),
                updated_by: getMemberId(),
            },
        };
        try {
            const res = await updateForm(payload).unwrap();
            await getForm(activeDAO);
            await editFormClick?.();
            await editFormClick?.();
            onClose?.();
            console.log(res);
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };

    const handleSubmit = async () => {
        //form validate
        if (
            data.some((item) => {
                if (item.type === AnswerType.TEXT) {
                    return item.text === '';
                }
            })
        ) {
            toastCall('Please fill all the answers');
            return;
        }

        const filteredData = data.filter(
            (item) => item.type !== AnswerType.TEXT && item.type !== AnswerType.ATTACHMENT
        );
        const optionsValid = filteredData.every((item) => {
            return item.options.some((option) => option.selected === true);
        });
        if (!optionsValid) {
            toastCall('Please select option(s)');
            return;
        }

        const payload = {
            response_id: '',
            wallet: type !== FormEnums.FormType.SUPPORT ? account! : getMemberId(),
            form_id: form_id,
            responses: data.map((item) => ({
                question: item.question,
                type:
                    item.type === AnswerType.TEXT
                        ? FormEnums.QuestionType.TEXT
                        : item.type === AnswerType.SINGLE_SELECT
                        ? FormEnums.QuestionType.SELECT
                        : item.type === AnswerType.MULTI_SELECT
                        ? FormEnums.QuestionType.MULTISELECT
                        : item.type === AnswerType.ATTACHMENT
                        ? FormEnums.QuestionType.ATTACHMENT
                        : FormEnums.QuestionType.ATTACHMENT_WITH_VIDEO,
                select: (item.options || [])?.map((item) => item.value),
                answer:
                    item.type === AnswerType.TEXT ||
                    item.type === AnswerType.ATTACHMENT ||
                    item.type === AnswerType.ATTACHMENT_WITH_VIDEO
                        ? [item.text]
                        : (item.options || [])
                              ?.filter((item) => item.selected)
                              .map((item) => item.value),
                attachment: item.attachment ? item.attachment : '',
            })),
            metadata: {
                user_agent: window.navigator.userAgent,
                member_id: getMemberId() || '',
            },
        };

        try {
            setLoad(true);
            const res = await createResponse({ response: payload, daoId: daoid! }).unwrap();
            // sendNotification({
            //   to: [daoid!],
            //   for: NotificationsEnums.NotificationFor.ADMIN,
            //   from: account!,
            //   origin: 'deal-pipeline',
            //   by: NotificationsEnums.NotificationCreatedby.MEMBER,
            //   metadata: {
            //     id: res?.data?.project_id,
            //     // id: paymentMock.payment_id,
            //   },
            //   type: NotificationsEnums.SocketEventsToService.DEAL_FORM_RESPONSE,
            // });
            setLoad(false);
            navigate('/dashboard/1');
            console.log(res);
        } catch (err: any) {
            setLoad(false);
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
        console.log(payload);
    };

    //firct character capitalise
    const capitalize = (s: string) => {
        if (typeof s !== 'string') return '';
        return s.charAt(0).toUpperCase() + s.slice(1);
    };

    return !load ? (
        <Popup className={styles.root} onClose={onClose}>
            {/* prettier-ignore */}
            <PopupTitle
        icon="/img/icons/create-form.png"
        title={<><strong>{isResponse ? capitalize(type as string) : 'Update'}</strong> Form</>}
      />
            <ul className={styles.body}>
                {data.map((item, index) => (
                    <UpdateFormItem
                        data={item}
                        onItemAdd={() => handleAddItem(item.type)}
                        onDataRemove={handleRemoveItem.bind(null, item.id)}
                        onDataChange={handleChangeItem.bind(null, item.id)}
                        isFirst={index === 0}
                        key={index}
                        isResponse={isResponse}
                        type={type!}
                    />
                ))}
                {!isResponse && (
                    <button
                        className={styles.headAddItem}
                        onClick={() => {
                            handleAddItem(AnswerType.TEXT);
                        }}
                        style={{ marginTop: '20px' }}
                    >
                        <span style={{ color: '#b2ffc3', font: '600 17px/1 "Lato", sans-serif' }}>
                            Add Question
                        </span>
                    </button>
                )}
            </ul>

            <footer className={styles.controls}>
                {/* <Button color="green" className={styles.controlsBtn}>
          <span>Save</span>
        </Button> */}
                <Button
                    color="orange"
                    className={styles.controlsBtn}
                    onClick={!isResponse ? handlePublish : handleSubmit}
                >
                    <span>{!isResponse ? 'Publish' : 'Submit'}</span>
                </Button>
            </footer>
        </Popup>
    ) : (
        <Loader />
    );
};

export default UpdateForm;
