import { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { GetFormDataItemType, getFormDataItem } from './utils/createFormData';
import Button from 'ui/@buttons/Button/Button';
import CreateFormItem from './CreateFormItem';
import styles from './styles/CreateForm.module.scss';

interface CreateFormProps {}

const MAX_QUESTIONS_LENGTH = 3;

const CreateForm: React.FC<CreateFormProps> = () => {
  const [data, setData] = useState<GetFormDataItemType[]>([getFormDataItem(1)]);

  const handleAddItem = () => {
    if (data.length < MAX_QUESTIONS_LENGTH) {
      setData([...data, getFormDataItem(data.length + 1)]);
    }
  };

  const handleRemoveItem = (id: number) => {
    setData(
      data.filter((item) => item.id !== id).map((item, idx) => ({ ...item, id: idx + 1 }))
    );
  };

  const handleChangeItem = (id: number, newData: GetFormDataItemType) => {
    setData(data.map((item) => (item.id === id ? newData : item)));
  };

  return (
    <Popup className={styles.root}>
      {/* prettier-ignore */}
      <PopupTitle
        icon="/img/icons/create-form.png"
        title={<><strong>Create</strong> Form</>}
      />
      <ul className={styles.body}>
        {data.map((item, index) => (
          <CreateFormItem
            data={item}
            onItemAdd={handleAddItem}
            onDataRemove={handleRemoveItem.bind(null, item.id)}
            onDataChange={handleChangeItem.bind(null, item.id)}
            isFirst={index === 0}
            key={index}
          />
        ))}
      </ul>
      <footer className={styles.controls}>
        <Button color="green" className={styles.controlsBtn}>
          <span>Save</span>
        </Button>
        <Button color="orange" className={styles.controlsBtn}>
          <span>Publish</span>
        </Button>
      </footer>
    </Popup>
  );
};

export default CreateForm;
