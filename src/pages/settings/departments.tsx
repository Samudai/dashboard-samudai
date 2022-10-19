import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectActiveDao } from 'store/features/common/slice';
import { roles } from 'store/services/Settings/model';
import {
  useCreateDepartmentMutation,
  useLazyGetDepartmentsQuery,
} from 'store/services/Settings/settings';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import SelectMembers from 'components/@pages/settings/SelectMembers';
import SelectRole from 'components/@pages/settings/SelectRole';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import SetupSkillsSelected from 'components/@signup/ProfileSetup/steps/SetupSkills/elements/SetupSkillsSelected';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import TextArea from 'ui/@form/TextArea/TextArea';
import { toast } from 'utils/toast';
import styles from 'styles/pages/access-managment.module.scss';

interface AccessManagmentProps {}

const AccessManagment: React.FC<AccessManagmentProps> = () => {
  const [text, setText, trimText, cleartext] = useInput<HTMLTextAreaElement>('');
  const [getDepartments] = useLazyGetDepartmentsQuery();
  const [createDepartment] = useCreateDepartmentMutation();
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const [load, setLoad] = useState(false);
  const [formData, setFormData] = useState<string[]>([]);

  useEffect(() => {
    const fun = async () => {
      try {
        setLoad(false);
        const res = await getDepartments(activeDao).unwrap();
        const val: string[] = [];
        res?.data?.forEach((item) => val.push(item.name));
        setFormData(val);
        setLoad(true);
      } catch (err: any) {
        toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
      }
    };
    fun();
  }, [daoid]);

  const handleSave = async () => {
    try {
      await createDepartment({
        departments: [text],
        daoId: activeDao,
      }).unwrap();
      setFormData([...formData, text]);
      cleartext();
      toast('Success', 5000, 'Departments created', '')();
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', 'Please Try Again')();
    }
  };

  const onRemoveDepartment = (name: string) => {
    const department = formData.filter((skillName) => skillName !== name);
    setFormData(department);
  };

  return (
    <SettingsLayout>
      {load ? (
        <Popup className={styles.root}>
          <div
            style={{
              marginTop: '20px',
              color: 'white',
              font: '500 16px/1.25 "Lato", sans-serif',
            }}
          >
            {/* <PopupSubtitle text="Added Departments" className={styles.rateSubtitle} /> */}
            <span>Added Departments</span>
          </div>

          <SetupSkillsSelected skills={formData} onRemoveSkill={() => {}} />

          <div
            style={{
              marginTop: '20px',
              color: 'white',
              font: '500 16px/1.25 "Lato", sans-serif',
            }}
          >
            {/* <PopupSubtitle text="Add new Department" className={styles.rateSubtitle} /> */}
            <span>Add new Department</span>
          </div>

          <ul className={styles.row}>
            <div
              style={{
                width: '100%',
                position: 'relative',
                marginTop: '20px',
              }}
            >
              <button
                style={{
                  position: 'absolute',
                  top: '28px',
                  right: '3px',
                  color: 'wheat',
                  width: '60px',
                }}
                onClick={() => {
                  if (text.trim().length === 0) return;
                  handleSave();
                }}
              >
                Add
              </button>
              <TextArea
                style={{ minHeight: '100px' }}
                placeholder="Type text..."
                className={styles.textarea}
                value={text}
                onChange={setText}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    if (text.trim() === '') return;
                    handleSave();
                  }
                }}
              />
            </div>
            {/* <div style={{ display: 'flex', justifyContent: 'end', marginRight: '10px' }}>
              <Button
                color="green"
                className={styles.saveBtn}
                onClick={handleSave}
                disabled={formData.length === 0}
              >
                <span>Save</span>
              </Button>
            </div> */}
          </ul>

          {/* <SetupSkillsInput selectedSkills={state.department} onAddSkill={onAddDepartment} /> */}
        </Popup>
      ) : (
        <Loader />
      )}
    </SettingsLayout>
  );
};

export default AccessManagment;
