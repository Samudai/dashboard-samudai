import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import {
    AnswerType,
    FormDataOption,
    GetFormDataItemType,
    genFormDataOption,
    getFormDataDefault,
} from './utils/createFormData';
import { FormEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectStyles } from 'root/constants/selectStyles';
import CloseButton from 'ui/@buttons/Close/Close';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import FileInput from 'ui/@form/FileInput/FileInput';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import TextArea from 'ui/@form/TextArea/TextArea';
import TextInput from 'ui/@form/TextInput/TextInput';
import { File } from 'ui/Attachment';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import { uploadFile } from 'utils/fileupload/fileupload';
import { cutText } from 'utils/format';
import { toast } from 'utils/toast';
import { FileUploadType, StorageType } from 'utils/types/FileUpload';
import styles from './styles/CreateFormItem.module.scss';

interface CreateFormItemProps {
    data: GetFormDataItemType;
    isFirst: boolean;
    onItemAdd: () => void;
    onDataRemove: () => void;
    onDataChange: (data: GetFormDataItemType) => void;
    isResponse?: boolean;
    type: FormEnums.FormType;
}

const UpdateFormItem: React.FC<CreateFormItemProps> = ({
    data,
    isFirst,
    onItemAdd,
    onDataChange,
    onDataRemove,
    isResponse,
    type,
}) => {
    const [answerType, setAnswerType] = useState(data.type || AnswerType.TEXT);
    const [fileName, setFileName] = useState<string>('');
    const [load, setLoad] = useState<boolean>(false);

    useEffect(() => {
        console.log(data.type);
        setAnswerType(data.type || AnswerType.TEXT);
    }, [data]);

    const handleFileLoad = async (file: File | null) => {
        try {
            const validExtensions = ['pdf', 'doc', 'csv', 'xlsx', 'docx', 'jpg', 'jpeg', 'png'];
            const ext = file?.name.split('.').pop();
            if (ext && !validExtensions.includes(ext)) {
                toast('Attention', 5000, 'File format not supported', 'Upload a different file')();
                return;
            }
            setLoad(true);
            if (!file) return toast('Failure', 5000, 'Upload a file', '')();
            if (file?.size > 1e7) return toast('Failure', 5000, 'Upload a smaller file', '')();
            toast('Attention', 3000, 'Uploading File', '')();
            const res = await uploadFile(
                file,
                FileUploadType.RESPONSE,
                StorageType.SPACES,
                data?.id.toString()
            );
            onDataChange({ ...data, attachment: res, text: file?.name });
            setFileName(file?.name);
            setLoad(false);
            toast('Success', 5000, 'File uploaded', '')();
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };

    const handleVideoFileLoad = async (file: File | null) => {
        try {
            const validExtensions = [
                'pdf',
                'doc',
                'csv',
                'xlsx',
                'docx',
                'jpg',
                'jpeg',
                'png',
                'mp4',
                'gif',
                'mov',
                'avi',
                'flv',
                'wmv',
            ];
            const ext = file?.name.split('.').pop();

            if (ext && !validExtensions.includes(ext)) {
                toast('Attention', 5000, 'File format not supported', 'Upload a different file')();
                return;
            }
            setLoad(true);
            if (!file) return toast('Failure', 5000, 'Upload a file', '')();
            if (file?.size > 5e7) return toast('Failure', 5000, 'Upload a smaller file', '')();
            toast('Attention', 3000, 'Uploading File', '')();
            const res = await uploadFile(
                file,
                FileUploadType.RESPONSE,
                StorageType.SPACES,
                data?.id.toString()
            );

            console.log('urlll : ', res);

            onDataChange({ ...data, attachment: res, text: file?.name });
            setFileName(file?.name);
            setLoad(false);
            toast('Success', 5000, 'File uploaded', '')();
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };

    const handleQuestion = (e: React.ChangeEvent<HTMLInputElement>) => {
        onDataChange({ ...data, question: e.target.value });
    };

    const handleText = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onDataChange({ ...data, text: e.target.value });
    };

    const handleOptionAdd = () => {
        onDataChange({
            ...data,
            options: [...data.options, genFormDataOption(data.options.length + 1)],
        });
    };

    const handleOptionRemove = (id: number) => {
        onDataChange({
            ...data,
            options: data.options.filter((o) => o.id !== id),
        });
    };

    const handleSelect = (item: FormDataOption) => {
        const options = data.options.map((option) => ({
            ...option,
            selected:
                answerType === AnswerType.MULTI_SELECT
                    ? item.value === option.value
                        ? !option.selected
                        : option.selected
                    : item.value === option.value
                    ? true
                    : false,
        }));

        onDataChange({ ...data, options });
    };

    const handleOptionChange = (id: number, newData: FormDataOption) => {
        onDataChange({
            ...data,
            options: data.options.map((option) => (option.id === id ? newData : option)),
        });
    };
    const handleAnswerType = ({ value }: { value: AnswerType }) => {
        setAnswerType(value);
        onDataChange({ ...data, ...getFormDataDefault(value) });
    };

    return (
        <li className={styles.root}>
            <div className={styles.head}>
                {!isResponse && (
                    <h3 className={styles.headTitle}>
                        <span>Question</span>
                        {!isFirst && !isResponse && (
                            <CloseButton className={styles.headRemoveBtn} onClick={onDataRemove} />
                        )}
                    </h3>
                )}
                {/* {isFirst && !isResponse && (
          <button className={styles.headAddItem} onClick={onItemAdd}>
            <PlusIcon />
            <span>Add Question</span>
          </button>
        )} */}
            </div>
            <Input
                value={data.question}
                onChange={!isResponse ? handleQuestion : () => {}}
                className={styles.question}
                icon={<p className={styles.questionIndex}>{data.id}.</p>}
                // disabled={isResponse}
            />
            {!isResponse && (
                <>
                    <PopupSubtitle
                        text="Select Answer Type"
                        className={styles.selectTypeSubtitle}
                    />
                    <Select
                        className={styles.type}
                        value={{ value: answerType }}
                        options={Object.values(AnswerType).map((value) => ({ value }))}
                        onChange={handleAnswerType as any}
                        formatOptionLabel={(data: { value: AnswerType }) => (
                            <p className={styles.typeName}>{data.value}</p>
                        )}
                        classNamePrefix="rs"
                        isSearchable={false}
                        styles={selectStyles}
                    />
                </>
            )}
            {isResponse && answerType === AnswerType.TEXT && (
                <TextArea
                    placeholder="Write the answer"
                    className={styles.description}
                    value={data.text}
                    onChange={handleText}
                />
            )}
            {[AnswerType.SINGLE_SELECT, AnswerType.MULTI_SELECT].includes(answerType) && (
                <ul className={styles.select}>
                    {data.options.map((option) => (
                        <li className={styles.selectOption} key={option.value}>
                            {answerType === AnswerType.SINGLE_SELECT && (
                                <Radio
                                    onChange={
                                        isResponse ? handleSelect.bind(null, option) : () => {}
                                    }
                                    className={styles.selectRadio}
                                    checked={option.selected}
                                />
                            )}
                            {answerType === AnswerType.MULTI_SELECT && (
                                <Checkbox
                                    onClick={isResponse ? (e) => handleSelect(option) : () => {}}
                                    className={styles.selectCheckbox}
                                    active={option.selected}
                                />
                            )}
                            <TextInput
                                value={option.value}
                                onChange={
                                    !isResponse
                                        ? (e) =>
                                              handleOptionChange(option.id, { ...option, value: e })
                                        : () => {}
                                }
                                className={styles.selectName}
                                classNameAll={styles.selectNameAll}
                                disabled={isResponse}
                            />
                            {!isResponse && (
                                <CloseButton
                                    className={styles.selectRemoveBtn}
                                    onClick={handleOptionRemove.bind(null, option.id)}
                                />
                            )}
                        </li>
                    ))}
                    {!isResponse && (
                        <li className={styles.addOptionsBtn} onClick={handleOptionAdd}>
                            <PlusIcon />
                            <span>Add Options</span>
                        </li>
                    )}
                </ul>
            )}
            {answerType === AnswerType.ATTACHMENT && isResponse && (
                <FileInput className={styles.attachment} onChange={handleFileLoad}>
                    <p className={styles.attachmentBtn}>
                        <AttachmentIcon />
                        <span style={{ display: 'block' }}>Upload</span>
                        {!!fileName && (
                            <>
                                <span className={styles.attachmentName} style={{ color: 'white' }}>
                                    {cutText(fileName, 20)}
                                </span>
                                <div
                                    onClick={(e: any) => {
                                        e.stopPropagation();
                                        onDataChange({ ...data, attachment: '' });
                                        setFileName('');
                                    }}
                                >
                                    <CloseButton className={styles.headRemoveBtn} />
                                </div>
                            </>
                        )}
                    </p>
                </FileInput>
            )}
            {answerType === AnswerType.ATTACHMENT_WITH_VIDEO && isResponse && (
                <FileInput className={styles.attachment} onChange={handleVideoFileLoad}>
                    <p className={styles.attachmentBtn}>
                        <AttachmentIcon />
                        <span style={{ display: 'block' }}>Upload</span>
                        {!!fileName && (
                            <>
                                <span className={styles.attachmentName} style={{ color: 'white' }}>
                                    {cutText(fileName, 20)}
                                </span>
                                <div
                                    onClick={(e: any) => {
                                        e.stopPropagation();
                                        onDataChange({ ...data, attachment: '' });
                                        setFileName('');
                                    }}
                                >
                                    <CloseButton className={styles.headRemoveBtn} />
                                </div>
                            </>
                        )}
                    </p>
                </FileInput>
            )}
            {(answerType === AnswerType.ATTACHMENT ||
                answerType === AnswerType.ATTACHMENT_WITH_VIDEO) &&
                !isResponse && (
                    <div className={styles.attachment}>
                        <p className={styles.attachmentBtn}>
                            <AttachmentIcon />
                            <span>Upload</span>
                        </p>
                    </div>
                )}
        </li>
    );
};

export default UpdateFormItem;
