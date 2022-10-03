import { useEffect, useState } from 'react';
import { ProjectResponse, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import { clsx } from 'clsx';
import {
  selectActiveDao,
  selectDropdown,
  selectNotionProject,
  selectRoles,
} from 'store/features/common/slice';
import { getProjectByMemberIdQRequest } from 'store/services/projects/model';
import { useAddColumnMutation } from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { dynamicColumnType } from 'utils/helpers/KanbanHelper';
import TaskAddSelect from './TaskSelect';
import styles from './TaskAdd.module.scss';

interface dropdownItem {
  id: string;
  name: string;
  items?: TaskResponse[];
}

interface ColumnAddProps {
  close?: () => void;
  status: dynamicColumnType[];
  id: string;
}

const TaskAddColumn: React.FC<ColumnAddProps> = ({ close: onClose, status, id }) => {
  const activeDao = useTypedSelector(selectActiveDao);
  const [updateColumn] = useAddColumnMutation();
  const [dropDown1, setDropDown1] = useState<dynamicColumnType>({
    id: 99,
    name: '',
    items: [],
  });
  const [dropDown2, setDropDown2] = useState<dynamicColumnType>({
    id: 99,
    name: '',
    items: [],
  });
  const [name, setName] = useInput('');

  const handleSubmit = () => {
    const output = [];
    const localData = localStorage.getItem('signUp');
    const parsedData = JSON.parse(localData!);
    const member_id = parsedData?.member_id;
    const selectedPosition = status.findIndex(
      (item) => item.name === (dropDown1.id === 99 ? dropDown2.name : dropDown1.name)
    );

    console.log(dropDown1.id, dropDown2.id, selectedPosition);
    if (dropDown1.id === 1) {
      output.push({
        column_id: 1,
        name: name,
      });
      status.forEach((item, index) => {
        output.push({
          column_id: item.id + 1,
          name: item.name,
        });
      });
    } else if (dropDown2.id === status.length) {
      status.forEach((item, index) => {
        output.push({
          column_id: item.id,
          name: item.name,
        });
      });
      output.push({
        column_id: status.length + 1,
        name: name,
      });
    } else if (dropDown1.id !== 99) {
      status.forEach((item, index) => {
        if (index < selectedPosition) {
          output.push({
            column_id: item.id,
            name: item.name,
          });
        } else if (index === selectedPosition) {
          output.push({
            column_id: index + 1,
            name: name,
          });
          output.push({
            column_id: index + 2,
            name: item.name,
          });
        } else {
          output.push({
            column_id: item.id + 2,
            name: item.name,
          });
        }
        // output[selectedPosition + 1] = {
        //   column_id: selectedPosition + 1,
        //   name: name,
        // };
      });
    } else {
      const newPosition = selectedPosition + 1;
      status.forEach((item, index) => {
        if (index <= selectedPosition) {
          output.push({
            column_id: item.id,
            name: item.name,
          });
        }
      });
      output.push({
        column_id: selectedPosition + 2,
        name: name,
      });
      status.forEach((item, index) => {
        if (index > selectedPosition) {
          output.push({
            column_id: item.id + 1,
            name: item.name,
          });
        }
      });
    }

    const payload = {
      projectId: id,
      columns: output,
      updated_by: member_id,
    };
    updateColumn(payload)
      .unwrap()
      .then((res) => {
        console.log(res);
        onClose?.();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDropDown1 = (item: dynamicColumnType) => {
    setDropDown1(item);
    setDropDown2({ id: 99, name: '', items: [] });
  };
  const handleDropDown2 = (item: dynamicColumnType) => {
    setDropDown2(item);
    setDropDown1({ id: 99, name: '', items: [] });
  };
  return (
    <div className={styles.root}>
      <PopupSubtitle text="Column you want to add before" className={styles.subtitle} />
      <Input
        className={styles.firstInput}
        value={name}
        placeholder="Column Name"
        onChange={setName}
      />
      <ul className={styles.row} data-row-first>
        <li className={styles.colLeft}>
          <PopupSubtitle text="Before" className={styles.subtitle} />
          <TaskAddSelect
            active={dropDown1}
            columns={status || []}
            onChangeColumns={handleDropDown1}
          />
        </li>
        <li className={styles.colRight}>
          <PopupSubtitle text="After" className={styles.subtitle} />
          <TaskAddSelect
            active={dropDown2}
            columns={status || []}
            onChangeColumns={handleDropDown2}
          />
        </li>
      </ul>
      <Button color="orange" className={styles.submit} onClick={handleSubmit}>
        <span>Add Column</span>
      </Button>
    </div>
  );
};

export default TaskAddColumn;
