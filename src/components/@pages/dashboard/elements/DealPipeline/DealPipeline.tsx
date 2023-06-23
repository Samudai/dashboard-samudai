import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AccessEnums, FormEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccess, selectAccessList, selectActiveDao } from 'store/features/common/slice';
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

const DealPipeline: React.FC<DealPipelineProps> = (props) => {
    const createFormPopup = usePopup();
    const updateFormPopup = usePopup();
    const { daoid } = useParams();
    const navigate = useNavigate();
    const activeDao = useTypedSelector(selectActiveDao);
    const [getForm] = useLazyGetFormQuery();
    const [getResponses] = useLazyResponsesByDaoIDQuery();
    const [data, setData] = useState<GetFormDataItemType[]>([]);
    const [tempData, setTempData] = useState<any[]>([]);
    const [formId, setFormId] = useState<string>('');
    const [type, setType] = useState<FormEnums.FormType>();
    const [responseId, setResponseId] = useState<string>('');
    const access =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;
    const editFormClick = async () => {
        try {
            const res = await getForm(activeDao, true);
            const modifiedData = res?.data?.data?.form?.questions.map((item, index) => ({
                id: index + 1,
                question: item.question,
                type:
                    item.type === 'text'
                        ? 'Text'
                        : item.type === 'select'
                        ? 'Single-Select'
                        : item.type === 'multi_select'
                        ? 'Multi-Select'
                        : 'Attachment',
                text: '',
                options: item.select.map((item, index) => ({
                    id: index + 1,
                    value: item,
                    selected: false,
                })),
            }));
            setFormId(res?.data?.data?.form?.form_id! || '');
            setData(modifiedData as GetFormDataItemType[]);
            setType(res?.data?.data?.form?.type!);
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };
    const applyFormClick = async () => {
        try {
            window.open(`${window.location.origin}/${formId}/form`, '_blank');
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };

    useEffect(() => {
        const fun = async () => {
            if (daoid) {
                try {
                    const res = await getResponses(daoid, true).unwrap();
                    setTempData(res?.data?.response || []);
                } catch (err: any) {
                    console.error(err);
                }
            }
        };
        fun();
    }, []);

    useEffect(() => {
        editFormClick();
    }, [tempData]);

      return (
            <Block className={styles.root} data-analytics-parent="deal_pipeline_widget">
                  <Block.Header className={styles.marginRight20}>
                        <Block.Title>Deal Pipeline</Block.Title>

                <div style={{ display: 'flex' }}>
                    {!!formId && (
                        <div style={{ marginRight: '10px' }}>
                            <Button
                                color="green"
                                className={styles.applyBtn}
                                onClick={applyFormClick}
                            >
                                <div className={styles.markIcon}>
                                    <MarkIcon />
                                </div>
                                <span>Apply</span>
                            </Button>
                        </div>
                    )}

                              {access && (
                                    <Button
                                          color="orange"
                                          className={styles.applyBtn}
                                          onClick={!!formId ? updateFormPopup.open : createFormPopup.open}
                            data-analytics-click="create_button"
                                    >
                                          <div className={styles.markIcon}>
                                                <MarkIcon />
                                          </div>
                                          <span>{!!formId ? 'Edit' : 'Create'} Form</span>
                                    </Button>
                              )}
                        </div>
                  </Block.Header>
                  <Block.Scrollable>
                        <ul className={styles.list}>
                              {tempData?.length > 0 &&
                                    access &&
                                    tempData
                                          .slice(0, 3)
                                          .map((item, id) => (
                                                <DealPipelineItem
                                                      name={walletFormatter(item?.wallet)}
                                                      date={item.created_at}
                                                      key={item.response_id}
                                                      item={item.responses}
                                                      form_id={item.form_id}
                                                      response_id={item.response_id}
                                                />
                                          ))}
                              {tempData.length === 0 && (
                                    <div
                                          style={{
                                                color: '#fdc087',
                                                margin: '20px 0',
                                                padding: '90px 0',
                                                textAlign: 'center',
                                          }}
                                    >
                                          <p className="dao-discussions__empty">There are no Deal Pipeline Forms.</p>
                                    </div>
                              )}
                        </ul>
      
                {/* <div className={styles.empty}>
                    <span className={styles.empty_block} />
                    
                    <p className={styles.empty_text}>
                        Create a New Deel Pipeline using the Form
                    </p>

                    <Button
                        className={styles.empty_formBtn}
                        color="orange-outlined"
                    >
                        <span>Deel Pipeline Form</span>
                    </Button>
                </div> */}
            </Block.Scrollable>
                  <PopupBox active={createFormPopup.active} onClose={createFormPopup.close}>
                        <Popup
                    className={styles.createForm}
                    onClose={createFormPopup.close}
                    dataParentId="create_form_modal"
                >
                              <CreateForm onClose={createFormPopup.close} editFormClick={editFormClick} />
                        </Popup>
                  </PopupBox>
                  <PopupBox active={updateFormPopup.active} onClose={updateFormPopup.close}>
                        <UpdateForm
                              onClose={updateFormPopup.close}
                              retreivedData={data}
                              form_id={formId}
                              isResponse={false}
                              editFormClick={editFormClick}
                              type={type}
                        />
                  </PopupBox>
            </Block>
      );
};

export default DealPipeline;
