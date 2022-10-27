import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useCreateDepartmentMutation,
  useLazyGetDepartmentsQuery,
} from 'store/services/Settings/settings';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import SetupSkillsSelected from 'components/@signup/ProfileSetup/steps/SetupSkills/elements/SetupSkillsSelected';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import { toast } from 'utils/toast';
import styles from 'styles/pages/settings-departments.module.scss';

interface AccessManagmentProps {}

const AccessManagment: React.FC<AccessManagmentProps> = () => {
  const [text, setText, trimText, cleartext] = useInput<HTMLInputElement>('');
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

  const handleAddDepartment = (ev: React.FocusEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (text.trim() === '') {
      console.log('wrk')
      toast(
        'Attention',
        3000,
        'Department creation',
        'Department name cannot be empty'
      );
      return;
    }
    handleSave();
  };

  return (
    <SettingsLayout>
      {load ? (
        <div className={styles.root}>
          <h2 className={styles.title}>Added Departments</h2>
          {formData.length > 0 ? (
            <SetupSkillsSelected skills={formData} onRemoveSkill={() => {}} />
          ) : (
            <p className={styles.noDepartments}>No departments.</p>
          )}
          <form className={styles.form} onSubmit={handleAddDepartment}>
            <h2 className={styles.title}>Add new Department</h2>

            <Input
              placeholder="Deparment name"
              className={styles.input}
              value={text}
              onChange={setText}
            />

            <Button color="orange" className={styles.addBtn} type="submit">
              <span>Add</span>
            </Button>
          </form>

          {/* <ul className={styles.row}>
            <div
              style={{
                width: '100%',
                position: 'relative',
                marginTop: '20px',
              }}
            >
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
          </ul> */}
        </div>
      ) : (
        <Loader />
      )}
    </SettingsLayout>
  );
};

export default AccessManagment;
