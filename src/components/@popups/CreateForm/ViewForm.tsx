import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { AnswerType, GetFormDataItemType, getFormDataItem } from './utils/createFormData';
import { FormEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useCreateResponseMutation,
  useLazyResponsesByFormIDQuery,
  useUpdateFormMutation,
} from 'store/services/Dashboard/dashboard';
import { useTypedSelector } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import { toast } from 'utils/toast';
import CreateFormItem from './CreateFormItem';
import UpdateFormItem from './UpdateFormItem';
import ViewFormItem from './ViewFormItem';
import styles from './styles/CreateForm.module.scss';

interface ViewFormProps {
  onClose?: () => void;
  retreivedData?: any; //GetFormDataItemType[];
  form_id: string;
  isResponse?: boolean;
  account?: string;
  daoid?: string;
}

const ViewForm: React.FC<ViewFormProps> = ({
  onClose,
  retreivedData,
  form_id,
  isResponse,
  account,
  daoid,
}) => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);
  const [getResponse] = useLazyResponsesByFormIDQuery();
  useEffect(() => {
    const fun = async () => {
      try {
        const res = await getResponse(form_id).unwrap();
        setData(res?.data?.response || []);
      } catch (err) {
        console.error(err);
      }
    };
    if ((retreivedData || []).length) {
      setData(retreivedData);
    } else {
      fun();
    }
    console.log('retreivedData', retreivedData);
  }, [form_id]);

  const [updateForm] = useUpdateFormMutation();
  const [createResponse] = useCreateResponseMutation();
  const activeDAO = useTypedSelector(selectActiveDao);
  console.log(data);
  return (
    <Popup className={styles.root}>
      {/* prettier-ignore */}
      <PopupTitle
        icon="/img/icons/create-form.png"
        title={<><strong>View</strong> Response</>}
      />
      <ul className={styles.body}>
        {retreivedData?.map((val: any, index: any) => (
          <ViewFormItem data={val} isFirst={index === 0} key={index} id={index} />
        ))}
      </ul>
      <footer className={styles.controls}>
        {/* <Button color="green" className={styles.controlsBtn}>
          <span>Save</span>
        </Button> */}
        <Button color="orange" className={styles.controlsBtn} onClick={onClose}>
          <span>Close</span>
        </Button>
      </footer>
    </Popup>
  );
};

export default ViewForm;
