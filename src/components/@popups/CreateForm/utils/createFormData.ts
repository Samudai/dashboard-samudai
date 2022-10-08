export enum AnswerType {
  TEXT = 'Text',
  SINGLE_SELECT = 'Single-Select',
  MULTI_SELECT = 'Multi-Select',
  ATTACHMENT = 'Attachment',
}

export interface FormDataType {
  id: number;
  question: string;
}

export interface FormDataOption {
  id: number;
  value: string;
  selected: boolean;
}

export interface FormDataData {
  text: string;
  options: FormDataOption[];
}

export type GetFormDataItemType = FormDataType & FormDataData;

export function getFormDataDefault() {
  return {
    text: '',
    options: [],
  };
}

export function getFormDataItem(id: number): GetFormDataItemType {
  return Object.assign(
    {
      id,
      question: '',
    },
    getFormDataDefault()
  );
}

export function genFormDataOption(id: number): FormDataOption {
  return {
    id,
    value: 'Option' + id,
    selected: false,
  };
}
