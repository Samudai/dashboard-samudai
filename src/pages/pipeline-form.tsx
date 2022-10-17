import CreateForm from 'components/@popups/CreateForm/CreateForm';
import { useNavigate } from 'react-router-dom';
import styles from 'styles/pages/pipeline-form.module.scss';

interface PipelineFormProps {

}

const PipelineFormPage: React.FC<PipelineFormProps> = (props) => {
  const navigate = useNavigate();

  return (
    <div className={styles.root}>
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
          <CreateForm />
        </div>
      </div>
    </div>
  );
}

export default PipelineFormPage;