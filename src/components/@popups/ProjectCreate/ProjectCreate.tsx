import { useEffect, useState } from 'react';
import { RequestType } from '../../../utils/activity/sendActivityUpdate';
import ProjectSelect from '../ProjectImport/elements/ProjectSelect';
import ReposSelect from '../ProjectImport/elements/ReposSelect';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { ActivityEnums, NotificationsEnums, ProjectEnums } from '@samudai_xyz/gateway-consumer-types';
import dayjs, { Dayjs } from 'dayjs';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { addSingleProject } from 'store/features/projects/projectSlice';
import { useLazySearchMemberByDaoQuery } from 'store/services/Search/Search';
import { useLazyGetDepartmentsQuery } from "store/services/Settings/settings";
import { getProjectByMemberIdQRequest } from 'store/services/projects/model';
import { useLazyCheckGithubReposQuery, useLazyGetCurrencyForAddressQuery, useLazyGetReposQuery, useLazyGetTokensQuery } from 'store/services/projects/totalProjects';
import { useAddProjectsByMemberMutation, useGetProjectByMemberIdMutation } from 'store/services/userProfile/userProfile';
import store from 'store/store';
import useInput from 'hooks/useInput';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddPeople from 'components/@popups/components/elements/AddPeopleDao';
import AddTokenPopup from 'components/UserProfile/AddTokenPopup';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import { updateActivity } from 'utils/activity/updateActivity';
import sendNotification from 'utils/notification/sendNotification';
import { toast } from 'utils/toast';
import { IUser } from 'utils/types/User';
import { getMemberId } from 'utils/utils';
import styles from './ProjectCreate.module.scss';


interface ProjectCreateProps {
  fetch1?: (arg0: getProjectByMemberIdQRequest) => void;
  onClose?: () => void;
}
// const departments = [
//   { id: 'd7679fb2-c73f-4c76-b3cd-7b33e7f8c48b', name: 'tech' },
//   { id: 'd607c3f0-543a-486e-9917-e06a3b145136', name: 'design' },
// ];
interface dep {
  id: string;
  name: string;
}

const mock = [
  {
    id: 'ETH',
    name: 'ETH',
  },
  {
    id: 'MATIC',
    name: 'MATIC',
  },
  {
    id: 'USDC',
    name: 'USDC',
  },
  {
    id: 'USDT',
    name: 'USDT',
  },
  {
    id: 'DAI',
    name: 'DAI',
  },
];

interface IMember {
  member_id: string;
  profile_picture: string | null;
  username: string;
  name: string;
}

const ProjectCreate: React.FC<ProjectCreateProps> = ({ fetch1, onClose }) => {
  const [title, setTitle] = useInput('');
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [deadline, setDeadline] = useState<Dayjs | null>(null);
  const [bounty, setBounty] = useInput('');
  const [department, setDepartment] = useState<dep>({} as dep);
  const [departmentList, setDepartmentList] = useState<dep[]>([] as dep[]);
  const [token, setToken] = useState<dep>({} as dep);
  const [text, setText] = useInput<HTMLTextAreaElement>('');
  const [link, setLink] = useInput('');
  const [other, setOther] = useInput('');
  const [isOpen, setOpen] = useState(false);
  const [contributors, setContributors] = useState<IUser[]>([]);
  const [leads, setLeads] = useState<IMember[]>([]);
  const dispatch = useTypedDispatch();
  const activeDAO = useTypedSelector(selectActiveDao);
  const roles = useTypedSelector(selectRoles);
  const [tokenDropDown, setTokenDropDown] = useState<dep[]>(mock);
  const [addProjectApi] = useAddProjectsByMemberMutation();
  const [repos, setRepos] = useState<string[]>([] as string[]);
  const [selected, setSelected] = useState<string[]>([] as string[]);
  const [repo, setRepo] = useState<string>('');
  const [getRepos] = useLazyGetReposQuery();
  const [list, setList] = useState<string[]>([] as string[]);
  const [checkGithubRepos] = useLazyCheckGithubReposQuery();
  const [getCurrency] = useLazyGetCurrencyForAddressQuery();

  const [getProjects, { data: getProjectsData, isSuccess }] = useGetProjectByMemberIdMutation({ 
    fixedCacheKey: activeDAO 
  });
  const [departmentByDao] = useLazyGetDepartmentsQuery();
  const [getTokens] = useLazyGetTokensQuery();
  

  useEffect(() => {
    const fun = async () => {
      try {
        const res = await getTokens(activeDAO).unwrap();
        res?.data?.tokens?.length > 0 &&
          setTokenDropDown((prev) => {
            return [
              ...prev,
              ...res?.data?.tokens?.map((val) => {
                return {
                  id: val.ticker,
                  name: val.ticker,
                };
              }),
            ];
          });
      } catch (err) {
        console.log(err);
      }
    };
    fun();
  }, []);

  useEffect(() => {
    const fun = async () => {
      try {
        const res = await departmentByDao(activeDAO,true);
        const dep = res?.data?.data?.map((val) => {
          return { id: val.department_id, name: val.name };
        });
        setDepartmentList(dep || ([] as dep[]));
      } catch (err) {
        console.error(err);
      }
    };
    fun();
  }, [activeDAO]);

  useEffect(() => {
    const fun = async () => {
      try {
        const res = await checkGithubRepos(activeDAO);
        const val = res?.data?.data?.exists;
        if (val) {
          const repos = await getRepos(activeDAO);
          setRepos(repos?.data?.data?.repos || ([] as string[]));
          setList(repos?.data?.data?.repos || ([] as string[]));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fun();
  }, [activeDAO]);

  const handleAddProject = () => {
    const localData = localStorage.getItem('signUp');
    const parsedData = !!localData && JSON.parse(localData);
    const member_id = !!parsedData && parsedData.member_id;

    if (!title || title === '')
      return toast('Failure', 5000, 'Invalid Title', 'Title cannot be empty')();
    if (!!bounty && isNaN(Number(bounty)))
      return toast('Failure', 5000, 'Invalid Bounty', 'Bounty must be a number')();

    if (!!startDate && !!deadline && deadline.isBefore(startDate))
      return toast(
        'Failure',
        5000,
        'Invalid Deadline',
        'Deadline cannot be before start date'
      )();

    const payload = {
      member_id: member_id,
      daos: [
        {
          dao_id: activeDAO,
          roles,
        },
      ],
    };
      
    addProjectApi({
      project: {
        start_date: !!startDate ? startDate?.toISOString() : new Date().toISOString(),
        end_date: deadline?.toISOString(),
        title,
        budget_amount: Number(bounty),
        budget_currency: token.id,
        total_col: 5,
        department: departmentList.find((dep) => dep.name === department?.name)?.id,
        github_repos: selected,
        poc_member_id: leads[0]?.member_id,
        visibility: isOpen
          ? ProjectEnums.Visibility.PUBLIC
          : ProjectEnums.Visibility.PRIVATE,
        created_by: member_id,
        link_id: activeDAO,
        description: text,
        type: ProjectEnums.LinkType.DAO,
        project_type: ProjectEnums.ProjectType.DEFAULT,
        project_id: '',
        completed: false,
        pinned: false,
      },
    })
      .unwrap() //TODO: add back to reducer
      .then((res) => {
        console.log(res.data);
        dispatch(addSingleProject(res.data));
        fetch1!({
          member_id: member_id,
          daos: [
            {
              dao_id: activeDAO,
              roles,
            },
          ],
        });
        sendNotification({
          to: [leads[0]?.member_id],
          for: NotificationsEnums.NotificationFor.ADMIN,
          from: getMemberId(),
          origin: title,
          by: NotificationsEnums.NotificationCreatedby.MEMBER,
          metadata: {
            id: res.data.project_id!,
          },
          type: NotificationsEnums.SocketEventsToService.ADDED_TO_PROJECT,
        });
        updateActivity({
          dao_id: activeDAO,
          member_id: getMemberId(),
          project_id: res.data.project_id!,
          task_id: '',
          discussion_id: '',
          job_id: '',
          payment_id: '',
          bounty_id: '',
          action_type: ActivityEnums.ActionType.PROJECT_CREATED,
          visibility: isOpen
            ? ActivityEnums.Visibility.PUBLIC
            : ActivityEnums.Visibility.PRIVATE,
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
            project_name: title,
          },
          task: {
            task_name: '',
          },
          action: {
            message: '',
          },
          metadata: {
            title: title,
            id: res.data.project_id,
          },
        });
        getProjects(payload)
        onClose?.();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleAddContributor = (user: IUser) => {
    setContributors([...contributors, user]);
  };

  const handleAddLead = (user: IMember) => {
    setLeads([user]);
  };

  const tokenPopup = usePopup();

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/line-star.png"
        className={styles.mainTitle}
        title={
          <>
            Create <strong>New</strong> Project on Samudai
          </>
        }
      />

      <Input
        value={title}
        className={styles.inputTitle}
        placeholder="Title of project"
        onChange={setTitle}
      />
      {/* <PopupSubtitle className={styles.subtitle} text="Start Date" />
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <DatePicker value={startDate} onChange={setStartDate} />
        </li>
      </ul>
      <PopupSubtitle className={styles.subtitle} text="End Date" />
      <ul className={styles.row}>
        <li className={styles.colRight}>
          <DatePicker value={deadline} onChange={setDeadline} />
        </li>
      </ul> */}
      <ul className={`${styles.row} ${styles.rowDates}`}>
        <li className={styles.colLeft}>
          <PopupSubtitle className={styles.subtitleCol} text="Start Date" />
          <DatePicker value={startDate} onChange={setStartDate} />
        </li>
        <li className={styles.colRight}>
          <PopupSubtitle className={styles.subtitleCol} text="End Date" />
          <DatePicker value={deadline} onChange={setDeadline} />
        </li>
      </ul>

      <PopupSubtitle className={styles.subtitle} text="Department" />
      <ul className={styles.row}>
        {/* <li className={styles.colLeft}>
          <Input value={bounty} placeholder="$amount" onChange={setBounty} />
        </li> */}
        <li className={styles.colLeft}>
          {/* <PopupSubtitle className={styles.subtitle} text="Department" /> */}
          <ProjectSelect
            value={department}
            options={departmentList}
            onChange={(item) => setDepartment(item)}
            isClearable
          />
        </li>
        <li className={styles.colRight}>
          <AddPeople
            title="Rewiever/Project Lead"
            users={leads}
            onAddUser={handleAddLead}
          />
        </li>
      </ul>

      <ul className={`${styles.row} ${styles.rowDates}`}>
        <li className={styles.colLeft}>
          <div style={{ marginBottom: '13px' }}>
            <PopupSubtitle className={styles.subtitle} text="Bounty/Payout" />
          </div>
          <Input value={bounty} placeholder="Bounty" onChange={setBounty} />
        </li>
        <li className={styles.colRight}>
          <PopupSubtitle className={styles.subtitle} text="Select Currency" />
          <ProjectSelect
            value={token}
            options={tokenDropDown}
            onChange={(item) => setToken(item)}
            isClearable
          />
        </li>
      </ul>
      <Button color="green" onClick={tokenPopup.open} className={styles.addToken}>
        Add Token
      </Button>

      <PopupSubtitle className={styles.subtitle} text="Description" />
      <TextArea
        placeholder="Type text..."
        className={styles.textarea}
        value={text}
        onChange={setText}
      />

      {repos.length > 0 && (
        <>
          <div className={styles.github}>
            <div className={styles.githubIcon}>
              <img src="/img/socials/github.svg" alt="github" />
            </div>
            <p className={styles.githubText}>Github Repos</p>
          </div>
          <ReposSelect options={repos} setRepos={setSelected} />
        </>
      )}
      <ul className={styles.row}>
        {/* <li className={styles.colLeft}>
          <Input value={link} placeholder="Type link" onChange={setLink} />
        </li> */}
        <li className={styles.colOpen}>
          <div className={styles.checkbox} onClick={() => setOpen(!isOpen)}>
            <Checkbox value={isOpen} active={isOpen} className={styles.checkboxBlock} />
            <p className={styles.label}>Open to public contributors</p>
          </div>
        </li>
      </ul>

      <Button color="orange" className={styles.submit} onClick={handleAddProject}>
        <span>Create Project</span>
      </Button>
      <PopupBox active={tokenPopup.active} onClose={tokenPopup.close}>
        <AddTokenPopup onClose={tokenPopup.close} setDropValues={setTokenDropDown} />
      </PopupBox>
    </Popup>
  );
};

export default ProjectCreate;