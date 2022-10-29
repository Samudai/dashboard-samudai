import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Select1 from 'react-select';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import AddPeople from '../components/elements/AddPeopleDao';
import {
  ActivityEnums,
  Auth,
  NotificationsEnums,
  Provider,
  TaskResponse,
} from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisFetch, GnosisTypes } from '@samudai_xyz/web3-sdk';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { ethers } from 'ethers';
import { members } from 'root/members';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import {
  useGetParcelBalanceMutation,
  useGetProviderQuery,
} from 'store/services/payments/payments';
import {
  useCreateTaskMutation,
  useGetPRsMutation,
} from 'store/services/projects/totalProjects';
import store from 'store/store';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import { RequestType } from 'utils/activity/sendActivityUpdate';
import { updateActivity } from 'utils/activity/updateActivity';
import sendNotification from 'utils/notification/sendNotification';
import { parcelSign } from 'utils/parcelUtils';
import { toast } from 'utils/toast';
import { IPaymentCurrency } from 'utils/types/Payments';
import { IUser } from 'utils/types/User';
import { getMemberId } from 'utils/utils';
import styles1 from './ProviderSelect.module.scss';
import styles from './TaskAdd.module.scss';

type dynamicColumnType = {
  id: number;
  name: string;
  items: TaskResponse[];
};

interface TaskAddProps {
  close: () => void;
  columns: dynamicColumnType[];
  personal?: boolean;
  projectId?: string;
  repos: string[];
  selectedColumn?: dynamicColumnType;
}

interface gitHubDropDown {
  label: '';
  value: '';
}

interface IMember {
  member_id: string;
  profile_picture: string | null;
  username: string;
  name: string;
}

const TaskAdd: React.FC<TaskAddProps> = ({
  close,
  columns,
  personal,
  projectId,
  repos,
  selectedColumn,
}) => {
  const { id } = useParams();
  const [createTask] = useCreateTaskMutation();
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const providerEth = useTypedSelector(selectProvider);
  const { data: providerData, isSuccess } = useGetProviderQuery(daoid!);
  const [getParcelBalance] = useGetParcelBalanceMutation();

  const [name, setName] = useInput('');
  const [deadline, setDeadline] = useState<Dayjs | null>(dayjs());
  const [contributors, setContributors] = useState<IMember[]>([]);
  const [description, setDescription] = useInput<HTMLTextAreaElement>('');
  const [bounty, setBounty, _, clearBounty] = useInput('');
  const [github, setGithub] = useState<gitHubDropDown>({} as gitHubDropDown);
  const [options, setOptions] = useState<Provider[]>([] as Provider[]);
  const [activeProvider, setActiveProvider] = useState<Provider>({} as Provider);
  const [balance, setBalance] = useState<string>('');
  const [tokenType, setTokenType] = useState<string>('');
  const [tokenAddress, setTokenAddress] = useState<string>('');
  const [getPrs] = useGetPRsMutation();
  const [currency, setCurrency] = useState<IPaymentCurrency>({} as IPaymentCurrency);
  const [currencyList, setCurrencyList] = useState<IPaymentCurrency[]>(
    [] as IPaymentCurrency[]
  );
  const [sdkVale, setSdkValue] = useState<Gnosis | null>(null);

  const [providerList, setProviderList] = useState<
    {
      provider: Provider;
      value: string;
      token: string;
      tokenAddress: string;
    }[]
  >([]);
  console.log(selectedColumn);
  const [col, setCol] = useState(selectedColumn || columns[0]);

  const handleAddUser = (user: IMember) => {
    setContributors([...contributors, user]);
  };

  const onClickProvider = (provider: Provider) => {
    setActiveProvider(provider);
  };
  const handleAddProvider = () => {
    if (!activeProvider.name) return;
    if (Number(bounty) > Number(balance)) return;
    setProviderList([
      ...providerList,
      {
        provider: activeProvider,
        value: bounty,
        token: tokenType,
        tokenAddress: tokenAddress,
      },
    ]);
    setActiveProvider({} as Provider);
    clearBounty();
    setBalance('');
    setTokenType('');
    setTokenAddress('');
  };

  useEffect(() => {
    const fun = async () => {
      try {
        console.log(repos);
        const res = await getPrs({
          dao_id: daoid!,
          github_repos: repos,
        }).unwrap();
        console.log(res);
      } catch (err) {
        console.log(err);
      }
    };
    fun();
  }, []);

  useEffect(() => {
    if (activeProvider.provider_type !== 'wallet') {
      const gnosis = new GnosisFetch(activeProvider.address!, activeProvider.chain_id!);
      gnosis.getSafeBalance().then((res) => {
        const balance = res as GnosisTypes.SafeBalanceUsdResponse[];
        setBalance(ethers.utils.formatEther(balance[0].balance).toString().slice(0, 6));
        setTokenType(balance[0]?.token?.symbol || 'ETH');
        setTokenAddress(balance[0].tokenAddress);
      });
    } else {
      setBalance('');
      setTokenType('');
      setTokenAddress('');
    }
  }, [activeProvider.id, daoid]);

  useEffect(() => {
    const getCurrency = async () => {
      const provider = activeProvider;

      setCurrency({} as IPaymentCurrency);
      setCurrencyList([] as IPaymentCurrency[]);
      let value;
      let currencyVal: IPaymentCurrency[] = [];
      if (provider.provider_type === 'gnosis') {
        if (!!providerEth && !!provider.chain_id) {
          value = new Gnosis(providerEth, provider.chain_id);
          const res = (await value.getSafeBalance(
            provider.address!
          )) as GnosisTypes.SafeBalanceUsdResponse[];
          console.log('here:', res);
          if (res.length > 0) {
            res.forEach((item: GnosisTypes.SafeBalanceUsdResponse, id: number) => {
              currencyVal.push({
                currency: !!item.token ? item.token.name : 'ETH',
                balance: item.balance,
                token_address: item.tokenAddress,
                value: !!item.token ? item.token.name : 'ETH',
              });
            });
            setCurrency(currencyVal[0]);
            setCurrencyList(currencyVal);
          }
        }
      } else if (provider.provider_type === 'parcel') {
        if (!!provider.chain_id) {
          setCurrency({} as IPaymentCurrency);
          setCurrencyList([] as IPaymentCurrency[]);
          const auth: Auth = await parcelSign(providerEth!);
          const payload = {
            auth,
            chainId: provider.chain_id,
            safeAddress: provider.address,
          };
          getParcelBalance(payload)
            .unwrap()
            .then((res) => {
              if (
                (res?.data?.balances as GnosisTypes.SafeBalanceUsdResponse[]).length > 0
              ) {
                res.data?.balances.forEach((item: GnosisTypes.SafeBalanceUsdResponse) => {
                  currencyVal.push({
                    currency: !!item.token ? item.token.name : 'ETH',
                    balance: item.balance,
                    token_address: item.tokenAddress,
                    value: !!item.token ? item.token.name : 'ETH',
                  });
                });
                setCurrency(currencyVal[0]);
                setCurrencyList(currencyVal);
              }
            });
        }
      } else if (provider.provider_type === 'wallet') {
        console.log(providerEth?._network.name);
      }

      if (value) setSdkValue(value);
    };
    getCurrency();
  }, [activeProvider.id, daoid]);

  const handleSubmit = async () => {
    if (!name) return toast('Failure', 5000, 'Invalid Title', 'Title cannot be empty')();

    if (deadline && deadline.isBefore(new Date()))
      return toast(
        'Failure',
        5000,
        'Invalid Deadline',
        'Deadline cannot be in the past'
      )();

    const localData = localStorage.getItem('signUp');
    const parsedData = JSON.parse(localData!);
    const member_id = parsedData.member_id;
    const payout = providerList.map((item) => {
      return {
        payout_amount: Number(item.value),
        payout_currency: currency.currency || 'ETH',
        safe_address: item.provider.address,
        token_address: !!item.tokenAddress ? item.tokenAddress : undefined,
      };
    });
    const date = deadline?.isBefore(dayjs()) ? undefined : deadline?.toISOString();
    const payload = {
      task: {
        project_id: id === 'me' ? projectId! : id!,
        title: name,
        deadline: date,
        description,
        created_by: member_id as string,
        poc_member_id: member_id as string,
        col: col.id,
        position: 65536,
        payout: payout,
        assignee_member: contributors?.map((val) => val.member_id),
      },
    };
    try {
      await createTask(payload)
        .unwrap()
        .then((res) => {
          console.log(res);
          sendNotification({
            to: payload.task.assignee_member,
            for: NotificationsEnums.NotificationFor.MEMBER,
            from: member_id,
            origin: '/projects/createtask',
            by: NotificationsEnums.NotificationCreatedby.MEMBER,
            metadata: {
              id: res?.data!.task_id!,
              // id: paymentMock.payment_id,
            },
            type: NotificationsEnums.SocketEventsToService.TASK_REVIEW,
          });
          updateActivity({
            dao_id: daoid!,
            member_id: getMemberId(),
            project_id: id === 'me' ? projectId! : id!,
            task_id: res.data?.task_id!,
            discussion_id: '',
            job_id: '',
            payment_id: '',
            bounty_id: '',
            action_type: ActivityEnums.ActionType.TASK_CREATED,
            visibility: ActivityEnums.Visibility.PUBLIC,
            member: {
              username: store.getState().commonReducer?.member?.data.username || '',
              profile_picture:
                store.getState().commonReducer?.member?.data.profile_picture || '',
            },
            dao: {
              dao_name: store.getState().commonReducer?.activeDaoName || '',
              profile_picture: store.getState().commonReducer?.profilePicture || '',
            },
            project: {
              project_name: '',
            },
            task: {
              task_name: name,
            },
            action: {
              message: '',
            },
            metadata: {
              id: res?.data!.task_id!,
              title: name,
            },
          });
          // });
          close();
        });
    } catch (e) {
      console.error(e);
    }
  };

  const onClickCol = (item: dynamicColumnType) => {
    console.log(item);
    setCol(item);
    console.log(col);
  };

  const filteredOptions = () => {
    if (providerList.length === 0) return providerData?.data?.data;
    const option1 = providerData?.data?.data.filter(
      (item) => item.provider_type === providerList[0].provider.provider_type
    );
    const selected = providerList.map((item) => item.provider.provider_type);
    return option1?.filter((item) => !selected.includes(item.provider_type));
  };

  useEffect(() => {
    const opt = filteredOptions();
    setOptions(opt!);
  }, [activeProvider.id, providerList.length, providerData]);

  const renderList = () => {
    return providerList.map((item) => {
      const displayName = `${item.provider.provider_type} - ${item.provider.name}`;
      return (
        <ul className={styles.row} data-row-second>
          <li className={styles.col} style={{ width: '120px' }}>
            <Input title="" value={displayName} disabled />
          </li>
          <li className={styles.col} style={{ maxWidth: '100px' }}>
            <Input title="" value={item.value} disabled />
          </li>
          <li>
            <p className={styles.githubTitle} style={{ marginBottom: '15px' }}>
              <span></span>
            </p>
            <img
              src="/img/icons/delete.png"
              alt="delete"
              onClick={handleDelete(item.provider.id!)}
              style={{
                cursor: 'pointer',
                maxWidth: '30px',
                maxHeight: '30px',
                width: 'auto',
                height: 'auto',
              }}
            />
          </li>
        </ul>
      );
    });
  };

  const handleDelete = (id: number) => () => {
    setProviderList(providerList.filter((item) => item.provider.id !== id));
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/write.png"
        title={
          <>
            Add <strong>New</strong> Task
          </>
        }
      />
      <Input
        className={styles.firstInput}
        value={name}
        placeholder="Task Name"
        onChange={setName}
      />
      <ul className={styles.row} data-row-first>
        <li className={styles.colLeft}>
          <PopupSubtitle text="Deadline" />
          <DatePicker
            className={styles.deadline}
            value={deadline}
            onChange={setDeadline}
          />
        </li>
        {!personal && (
          <li className={styles.colRight}>
            <AddPeople
              title="Add Contributors"
              className={styles.contributors}
              users={contributors}
              onAddUser={handleAddUser}
            />
          </li>
        )}
      </ul>
      <PopupSubtitle className={styles.subtitle} text="Description" />
      <TextArea
        placeholder="Task description"
        className={styles.description}
        value={description}
        onChange={setDescription}
      />
      <PopupSubtitle className={styles.subtitle} text="Select Column" />
      <Select className={clsx(styles1.root)} closeClickItem closeClickOuside>
        <Select.Button className={styles1.btn} arrow>
          <div className={styles1.content}>
            <p className={styles1.name}>{col.name}</p>
          </div>
        </Select.Button>
        <Select.List className={styles1.list}>
          {columns.map((cur) => (
            <Select.Item
              key={cur.id}
              className={styles1.item}
              onClick={() => onClickCol(cur)}
            >
              <div className={styles1.content}>
                <p className={styles1.name}>{cur.name}</p>
              </div>
            </Select.Item>
          ))}
        </Select.List>
      </Select>
      <ul className={styles.row} data-row-second>
        <li className={styles.col}>
          <p className={styles.githubTitle}>
            <img src="/img/socials/github.svg" alt="github" />
            <span>Github Branch Link</span>
          </p>
          {/* <Select
            value={github}
            options={currencyList
              .map((item) => ({ ...item, value: item.currency }))
              .filter((i) => i.currency !== currency.currency)}
            onChange={(value) => setCurrency(value as IPaymentCurrency)}
            isSearchable={false}
            className={styles.currency}
            classNamePrefix="rs"
            formatOptionLabel={({ currency }: IPaymentCurrency) => (
              <div className={styles.currencyName}>{currency}</div>
            )}
            styles={paymentsSelectStyles}
          /> */}
        </li>
      </ul>
      {providerList.length > 0 && (
        <>
          <PopupSubtitle className={styles.subtitle} text="Selected Providers" />
          {renderList()}
        </>
      )}
      {!personal && (
        <>
          <ul className={styles.row} data-row-second>
            <li className={styles.col} style={{ width: '40%' }}>
              <p
                className={styles.githubTitle}
                style={{ marginBottom: '17px', color: '#52585E' }}
              >
                <span>Select Provider</span>
              </p>
              {/* <PopupSubtitle className={styles.subtitle} text="Select Provider" /> */}
              <Select className={clsx(styles1.root)} closeClickItem closeClickOuside>
                <Select.Button className={styles1.btn} arrow>
                  <div className={styles1.content}>
                    <p className={styles1.name}>
                      {activeProvider.provider_type} - {activeProvider.name}
                    </p>
                  </div>
                </Select.Button>
                <Select.List className={styles1.list}>
                  {(options || [])?.map((cur) => (
                    <Select.Item
                      key={cur.id}
                      className={styles1.item}
                      onClick={() => onClickProvider(cur)}
                    >
                      <div className={styles1.content}>
                        <p className={styles1.name}>
                          {cur.provider_type} - {cur.name}
                        </p>
                      </div>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select>
            </li>

            <li className={styles.col} style={{ width: '30%' }}>
              <Input
                title="Bounty/Payout"
                value={bounty}
                placeholder={balance || '$amount'}
                onChange={setBounty}
              />
            </li>
            <li className={styles.col} style={{ marginTop: '32px' }}>
              <Select className={clsx(styles1.root)} closeClickItem closeClickOuside>
                <Select.Button className={styles1.btn} arrow>
                  <div className={styles1.content}>
                    <p className={styles1.name}>{currency.currency}</p>
                  </div>
                </Select.Button>
                <Select.List className={styles1.list}>
                  {(currencyList || [])
                    ?.filter((val) => val.token_address !== currency.token_address)
                    .map((cur) => (
                      <Select.Item
                        key={cur.token_address}
                        className={styles1.item}
                        onClick={(value) =>
                          setCurrency(value as unknown as IPaymentCurrency)
                        }
                      >
                        <div className={styles1.content}>
                          <p className={styles1.name}>{cur.currency}</p>
                        </div>
                      </Select.Item>
                    ))}
                </Select.List>
              </Select>
            </li>
          </ul>
          <ul className={styles.row} data-row-second>
            <div style={{ marginLeft: '75%' }}>
              <Button color="orange" onClick={handleAddProvider}>
                <span>Add Provider</span>
              </Button>
            </div>
          </ul>
        </>
      )}

      <Button color="orange" className={styles.submit} onClick={handleSubmit}>
        <span>Create</span>
      </Button>
    </Popup>
  );
};

export default TaskAdd;
