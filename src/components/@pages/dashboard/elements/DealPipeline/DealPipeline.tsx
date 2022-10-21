import { useState } from 'react';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccess, selectActiveDao } from 'store/features/common/slice';
import { useLazyGetFormQuery } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import CreateForm from 'components/@popups/CreateForm/CreateForm';
import UpdateForm from 'components/@popups/CreateForm/UpdateForm';
import { GetFormDataItemType } from 'components/@popups/CreateForm/utils/createFormData';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Button from 'ui/@buttons/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import { toast } from 'utils/toast';
import DealPipelineItem from './DealPipelineItem';
import styles from './styles/DealPipeline.module.scss';

interface DealPipelineProps {}

const DealPipeline: React.FC<DealPipelineProps> = (props) => {
  const createFormPopup = usePopup();
  const updateFormPopup = usePopup();
  const activeDao = useTypedSelector(selectActiveDao);
  const [getForm] = useLazyGetFormQuery();
  const [data, setData] = useState<GetFormDataItemType[]>([]);
  const [formId, setFormId] = useState<string>('');
  const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;
  const editFormClick = async () => {
    try {
      const res = await getForm(activeDao);
      const modifiedData = res?.data?.data?.form?.questions.map((item, index) => ({
        id: index + 1,
        question: item.question,
        type:
          item.type === 'text'
            ? 'Text'
            : item.type === 'select'
            ? 'Single-Select'
            : 'Multi-Select',
        text: '',
        options: item.select.map((item, index) => ({
          id: index + 1,
          value: item,
          selected: false,
        })),
      }));
      setFormId(res?.data?.data?.form?.form_id!);
      setData(modifiedData as GetFormDataItemType[]);
      !!modifiedData && modifiedData.length > 0
        ? updateFormPopup.open()
        : createFormPopup.open();
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };
  return (
    <Block className={styles.root}>
      <Block.Header>
        <Block.Title>Deal Pipeline</Block.Title>
        {access && (
          <Button color="orange" className={styles.applyBtn} onClick={editFormClick}>
            <div className={styles.markIcon}>
              <MarkIcon />
            </div>
            <span>Edit Form</span>
          </Button>
        )}
      </Block.Header>
      <Block.Scrollable>
        <ul className={styles.list}>
          {Array.from({ length: 3 }).map((_, id) => (
            <DealPipelineItem name="Deal name" date="2022-10-07T09:00:00.470Z" key={id} />
          ))}
        </ul>
      </Block.Scrollable>
      <PopupBox active={createFormPopup.active} onClose={createFormPopup.close}>
        <Popup className={styles.createForm}>
          <CreateForm onClose={createFormPopup.close} />
        </Popup>
      </PopupBox>
      <PopupBox active={updateFormPopup.active} onClose={updateFormPopup.close}>
        <UpdateForm
          onClose={updateFormPopup.close}
          retreivedData={data}
          form_id={formId}
          isResponse={false}
        />
      </PopupBox>
    </Block>
  );
};

export default DealPipeline;
