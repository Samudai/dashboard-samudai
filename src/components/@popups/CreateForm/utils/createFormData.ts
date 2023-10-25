export enum AnswerType {
    TEXT = 'Text',
    SINGLE_SELECT = 'Single-Select',
    MULTI_SELECT = 'Multi-Select',
    ATTACHMENT = 'Attachment',
    ATTACHMENT_WITH_VIDEO = 'Attachment-With-Video',
}

export interface FormDataType {
    id: number;
    question: string;
    type: AnswerType;
}

export interface FormDataOption {
    id: number;
    value: string;
    selected: boolean;
}

export interface FormDataData {
    text: string;
    attachment?: string;
    options: FormDataOption[];
}

export type GetFormDataItemType = FormDataType & FormDataData;

export function getFormDataDefault(type: AnswerType) {
    return {
        text: '',
        options: [],
        type,
    };
}

export function getFormDataItem(id: number, type: AnswerType): GetFormDataItemType {
    return Object.assign(
        {
            id,
            question: '',
            type: AnswerType,
        },
        getFormDataDefault(type)
    );
}

export function genFormDataOption(id: number, value?: string): FormDataOption {
    return {
        id,
        value: value || 'Option' + id,
        selected: false,
    };
}
