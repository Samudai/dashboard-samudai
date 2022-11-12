import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Select from 'react-select';
import { ProjectEnums, ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { entropyToMnemonic } from 'ethers/lib/utils';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles1';
import { mockup_users } from 'root/mockup/users';
import { selectActiveDao } from 'store/features/common/slice';
import { IMember } from 'store/services/projects/model';
import {
  useLazyCheckGithubReposQuery,
  useLazyGetReposQuery,
  useUpdateProjectMutation,
} from 'store/services/projects/totalProjects';
import useDelayedSearch from 'hooks/useDelayedSearch';
import useInput from 'hooks/useInput';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import styles1 from 'components/@pages/settings/styles/SelectRole.module.scss';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import DeletePopUp from 'components/UserProfile/DeleteTaskPopUp';
import ShareProject from 'components/UserProfile/ShareProjectPopUp';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import Highlighter from 'ui/Highlighter/Highlighter';
import UserInfo from 'ui/UserInfo/UserInfo';
import { toast } from 'utils/toast';
import { gitHubAdmin } from 'utils/urls';
import styles from '../styles/Project.module.scss';

interface ProjectProps {
  project: ProjectResponse;
  onClose?: () => void;
  users?: IMember[];
}

const ProjectSettingsProject: React.FC<ProjectProps> = ({ project, onClose, users }) => {
  const dispatch = useTypedDispatch();
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const [getRepos] = useLazyGetReposQuery();
  const [list, setList] = useState<string[]>([] as string[]);
  const [checkGithubRepos] = useLazyCheckGithubReposQuery();
  const [updateProject] = useUpdateProjectMutation();
  const [connected, setConnected] = useState<boolean>(false);
  const [title, setTitle] = useInput(project?.title || '');
  const [text, setText] = useInput(project.description);
  const [startDate, setStartDate] = useState<Dayjs | null>(
    project.start_date ? dayjs(project.start_date) : null
  );
  const [deadline, setDeadline] = useState<Dayjs | null>(
    project.end_date ? dayjs(project.end_date) : null
  );
  const [repos, setRepos] = useState<string[]>([] as string[]);
  const [search, setSearch] = useState('');
  const [searchedRepos, setSearchedRepos] = useState<string[]>([] as string[]);

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search !== '') {
      const v = repos.filter((r) => r.trim().toLowerCase().includes(search));
      setList(v);
    } else {
      setList(repos);
    }
  }, 0);

  const handleSave = async () => {
    // if (startDate && startDate.isBefore(new Date())) return;

    if (!title || !text)
      return toast(
        'Failure',
        5000,
        'Invalid Request',
        'Please fill Title and Description'
      )();

    if (!!startDate && !!deadline && deadline.isBefore(startDate))
      return toast(
        'Failure',
        5000,
        'Invalid Deadline',
        'Deadline cannot be before start date'
      )();
    // if (!deadline || deadline.isBefore(startDate))
    //   return toast(
    //     'Failure',
    //     5000,
    //     'Invalid Deadline',
    //     'End date must be after start date'
    //   )();

    const localData = localStorage.getItem('signUp');
    let storedData = JSON.parse(localData!);
    const member_id = storedData.member_id;
    const payload = {
      project_id: project.project_id!,
      link_id: daoid!,
      type: ProjectEnums.LinkType.DAO,
      title,
      description: text,
      visibility: project.visibility,
      start_date: startDate?.toISOString(),
      end_date: deadline?.toISOString(),
      created_by: project.created_by,
      updated_by: member_id,
      github_repos: searchedRepos,
      department: project.department!,
      poc_member_id: project.poc_member_id!,
      discord_channel: project.discord_channel!,
      captain: project.captain!,
      project_type: project.project_type,
    };
    try {
      const res = await updateProject({ project: payload }).unwrap();
      if (res.data) onClose && onClose();
    } catch (err: any) {
      console.error(err);
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    searchDelay(value);
  };
  const handleChange = (e: any) => {
    console.log(e.map((x: { label: any }) => x.label));
    //setvales multiselect react-select
    setSearchedRepos(e.map((x: { label: any }) => x.label));
  };
  console.log(searchedRepos);
  const fun = async () => {
    try {
      const res = await checkGithubRepos(daoid!);
      const val = res?.data?.data?.exists;
      if (val) {
        setConnected(true);
        const repos = await getRepos(daoid!);
        setRepos(repos?.data?.data?.repos || ([] as string[]));
        setList(repos?.data?.data?.repos || ([] as string[]));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fun();
  }, [daoid]);

  useEffect(() => {
    function checkUserData() {
      const localData = localStorage.getItem('githuborg');
      if (!!localData) {
        setConnected(localData === 'true');
        fun();
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);
  const sharePopUp = usePopup();
  const deletePopUp = usePopup();

  return (
    <div className={styles.root}>
      <AccessManagmentItem className={styles.centerItem} title="Name project">
        <Input
          value={title}
          className={styles.inputTitle}
          placeholder="Title of project"
          onChange={setTitle}
        />
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.centerItem} title="Description">
        <Input
          placeholder="Type text..."
          className={styles.textarea}
          value={text}
          onChange={setText}
        />
      </AccessManagmentItem>
      {!connected ? (
        <AccessManagmentItem title="Integrate">
          <ul className={styles.integrations}>
            <li className={styles.integrationsItem}>
              <button
                className={styles.integrationsBtn}
                onClick={() => {
                  localStorage.setItem('active', daoid!);
                  window.open(gitHubAdmin());
                }}
              >
                <img src="/img/socials/github.svg" alt="icon" />
                <span>GitHub</span>
              </button>
            </li>
          </ul>
        </AccessManagmentItem>
      ) : (
        <div style={{ margin: '30px 0' }}>
          <AccessManagmentItem className={styles.centerItem} title="Select Git Repos">
            <Select
              // classNamePrefix="basic-multi-select"
              classNamePrefix="rs"
              inputValue={search}
              defaultValue={project?.github_repos?.map((x) => ({ label: x, value: x }))}
              isClearable={true}
              isMulti={true}
              onInputChange={handleSearch}
              onChange={handleChange}
              options={list.map((value) => {
                return {
                  value: value,
                  label: value,
                };
              })}
              styles={{
                ...selectStyles,
                input: (base, state) => ({
                  ...selectStyles.input?.(base, state),
                  color: colors.white,
                }),
              }}
              placeholder="select repos"
              formatOptionLabel={(data: { value: string }) => (
                <div className={styles1.label}>
                  <Highlighter search={search} text={data?.value} />
                </div>
              )}
            />
          </AccessManagmentItem>
        </div>
      )}
      <AccessManagmentItem className={styles.centerItem} title="Start Date">
        <ul className={styles.row}>
          <li className={styles.colLeft}>
            <DatePicker value={startDate || null} onChange={setStartDate || null} />
          </li>
        </ul>
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.centerItem} title="End Date">
        <ul className={styles.row}>
          <li className={styles.colRight}>
            <DatePicker value={deadline} onChange={setDeadline} />
          </li>
        </ul>
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.membersItem} title="Members">
        <ul className={clsx(styles.users, 'orange-scrollbar')}>
          {!!users &&
            users?.length > 0 &&
            users?.map((user) => (
              <li className={styles.usersItem} key={user.member_id}>
                <div className={styles.usersLeft}>
                  <UserInfo
                    data={{
                      member_id: user.member_id,
                      username: user.username,
                      name: user.name,
                      profile_picture: user.profile_picture,
                    }}
                  />
                </div>
                {/* <div className={styles.usersRight}>
                  <p className={styles.usersTaskCount}>12</p>
                  <p className={styles.usersTaskTitle}>Tasks</p>
                </div> */}
              </li>
            ))}
          {!!users && users?.length === 0 && (
            <li className={styles.usersItem} style={{ padding: '0' }}>
              <div className={styles.usersLeft}>
                <p
                  className={styles.usersTaskCount}
                  style={{ color: '#fdc087', font: '400 14px/1.25 "Lato", sans-serif' }}
                >
                  No members assigned to tasks yet
                </p>
              </div>
            </li>
          )}
        </ul>
      </AccessManagmentItem>

      <AccessManagmentItem className={styles.centerItem} title="">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button
            color="lavender"
            className={styles.shareBtn}
            onClick={sharePopUp.open}
            style={{ margin: '0' }}
          >
            <span>Share</span>
          </Button>
          <Button
            color="green"
            className={styles.shareBtn}
            onClick={handleSave}
            style={{ margin: '0' }}
          >
            <span>Save</span>
          </Button>
        </div>
      </AccessManagmentItem>

      <AccessManagmentItem className={styles.centerItem} title="">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '50px' }}>
          <Button
            color="orange"
            className={styles.shareBtn}
            onClick={deletePopUp.open}
            style={{ margin: '0' }}
          >
            <span>Delete</span>
          </Button>
        </div>
      </AccessManagmentItem>
      <PopupBox active={sharePopUp.active} onClose={sharePopUp.close}>
        <ShareProject onClose={sharePopUp.close} projectId={project.project_id!} />
      </PopupBox>
      <PopupBox active={deletePopUp.active} onClose={deletePopUp.close}>
        <DeletePopUp onClose={deletePopUp.close} id={project.project_id!} project />
      </PopupBox>
    </div>
  );
};

export default ProjectSettingsProject;
