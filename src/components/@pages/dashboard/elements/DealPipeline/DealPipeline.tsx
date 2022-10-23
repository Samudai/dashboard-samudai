import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccess, selectActiveDao } from 'store/features/common/slice';
import {
  useLazyGetFormQuery,
  useLazyResponsesByDaoIDQuery,
  useLazyResponsesByFormIDQuery,
} from 'store/services/Dashboard/dashboard';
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
import { walletFormatter } from 'utils/utils';
import DealPipelineItem from './DealPipelineItem';
import styles from './styles/DealPipeline.module.scss';

interface DealPipelineProps {}
const tempData1 = [
  {
    response_id: '6352d09518a6e6400a15e001',
    form_id: '6351aac8d5922c5966002f1c',
    wallet: 'walletaddress',
    responses: [
      {
        question: ' how are you',
        type: 'text',
        select: [],
        answer: ['good'],
        attachment: '',
      },
      {
        question: 'what isyour age?',
        type: 'select',
        select: ['below 18', 'above 18'],
        answer: ['above 18'],
        attachment: '',
      },
    ],
  },
  {
    response_id: '6352d0d318a6e6400a15e002',
    form_id: '6351aac8d5922c5966002f1c',
    wallet: 'walletaddress',
    responses: [
      {
        question: ' how are you',
        type: 'text',
        select: [],
        answer: ['good'],
        attachment: '',
      },
      {
        question: 'what isyour age?',
        type: 'select',
        select: ['below 18', 'above 18'],
        answer: ['above 18'],
        attachment: '',
      },
    ],
  },
  {
    response_id: '6352d385814e820c0081e5ad',
    form_id: '6351aac8d5922c5966002f1c',
    wallet: '',
    responses: [
      {
        question: ' how are you',
        type: 'text',
        select: [],
        answer: ['good'],
        attachment: '',
      },
      {
        question: 'what isyour age?',
        type: 'select',
        select: ['below 18', 'above 18'],
        answer: ['above 18'],
        attachment: '',
      },
    ],
  },
  {
    response_id: '6352d3cd18a6e6400a15e003',
    form_id: '6351aac8d5922c5966002f1c',
    wallet: '',
    responses: [
      {
        question: ' how are you',
        type: 'text',
        select: [],
        answer: ['good'],
        attachment: '',
      },
      {
        question: 'what isyour age?',
        type: 'select',
        select: ['below 18', 'above 18'],
        answer: ['above 18'],
        attachment: '',
      },
    ],
  },
  {
    response_id: '6352d3dc18a6e6400a15e004',
    form_id: '6351aac8d5922c5966002f1c',
    wallet: '',
    responses: [
      {
        question: ' how are you',
        type: 'text',
        select: [],
        answer: ['good'],
        attachment: '',
      },
      {
        question: 'what isyour age?',
        type: 'select',
        select: ['below 18', 'above 18'],
        answer: ['above 18'],
        attachment: '',
      },
    ],
  },
  {
    response_id: '6352d409814e820c0081e5ae',
    form_id: '6351aac8d5922c5966002f1c',
    wallet: '',
    responses: [
      {
        question: ' how are you',
        type: 'text',
        select: [],
        answer: ['Good'],
        attachment: '',
      },
      {
        question: 'what isyour age?',
        type: 'select',
        select: ['below 18', 'above 18'],
        answer: ['above 18'],
        attachment: '',
      },
    ],
  },
];

const DealPipeline: React.FC<DealPipelineProps> = (props) => {
  const createFormPopup = usePopup();
  const updateFormPopup = usePopup();
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const [getForm] = useLazyGetFormQuery();
  const [getResponses] = useLazyResponsesByDaoIDQuery();
  const [data, setData] = useState<GetFormDataItemType[]>([]);
  const [tempData, setTempData] = useState<any[]>([]);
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

  useEffect(() => {
    const fun = async () => {
      if (daoid) {
        try {
          const res = await getResponses(daoid).unwrap();
          setTempData(res?.data?.response || []);
        } catch (err: any) {
          toast(
            'Failure',
            5000,
            'Something went wrong while fetching form responses',
            err?.data?.message
          )();
        }
      }
    };
    fun();
  }, []);
  return (
    <Block className={styles.root}>
      <Block.Header className={styles.marginRight20}>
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
          {tempData.slice(0, 3).map((item, id) => (
            <DealPipelineItem
              name={walletFormatter(item?.wallet)}
              date={item.created_at}
              key={item.response_id}
              item={item.responses}
              form_id={item.form_id}
            />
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
