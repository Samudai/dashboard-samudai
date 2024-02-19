import { useEffect } from 'react';
import Loader from 'components/Loader/Loader';
import styles from 'styles/pages/pipeline-form.module.scss';

require('dotenv').config();

function BillingTemp() {
    useEffect(() => {
        localStorage.setItem('billing-status', 'success');
        window.opener = null;
        window.close();
    }, []);

    return (
        <div className={styles.root}>
            <Loader />
        </div>
    );
}

export default BillingTemp;
