import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLazyGetFormbyFormIdQuery } from 'store/services/Dashboard/dashboard';
import CreateForm from 'components/@popups/CreateForm/CreateForm';
import UpdateForm from 'components/@popups/CreateForm/UpdateForm';
import { GetFormDataItemType } from 'components/@popups/CreateForm/utils/createFormData';
import Button from 'ui/@buttons/Button/Button';
import { toast } from 'utils/toast';
import styles from 'styles/pages/pipeline-form.module.scss';

interface PipelineFormProps {}

const PipelineFormPage: React.FC<PipelineFormProps> = (props) => {
  const navigate = useNavigate();
  const { formid } = useParams();
  const [getForm] = useLazyGetFormbyFormIdQuery();
  const [data, setData] = useState<GetFormDataItemType[]>([]);
  const [show, setShow] = useState(false);
  const [account, setAccount] = useState('');
  const [daoid, setDaoid] = useState('');

  const connectWallet = async () => {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    const account = accounts[0];
    setAccount(account);
  };

  useEffect(() => {
    const fun = async () => {
      try {
        const res = await getForm(formid!);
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
        setData(modifiedData as GetFormDataItemType[]);
        setDaoid(res?.data?.data?.form?.dao_id!);
        setShow(true);
      } catch (err: any) {
        toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
      }
    };
    if (!!account) {
      fun();
    }
  }, [formid, account]);

  return (
    <div className={styles.root}>
      {!!account ? (
        <div className="container">
          <header className={styles.head}>
            <img
              src={require('images/logo.png')}
              alt="logo"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/dashboard/1`)}
            />
          </header>
          <div className={styles.form}>
            {show && (
              <UpdateForm
                retreivedData={data}
                form_id={formid!}
                account={account}
                isResponse
                daoid={daoid}
              />
            )}
          </div>
        </div>
      ) : (
        <div
          style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Button
            color="green"
            onClick={connectWallet}
            style={{
              width: '200px',
            }}
          >
            Connect Wallet
          </Button>
        </div>
      )}
    </div>
  );
};

export default PipelineFormPage;
