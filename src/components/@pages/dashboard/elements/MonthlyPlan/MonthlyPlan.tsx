import { useEffect } from 'react';
import MonthlyPlanSkeleton from './MonthlyPlanSkeleton';
import { doneData, targetData } from './utils/data';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import ProgressBar from 'components/ProgressBar/ProgressBar';
import Skeleton from 'components/Skeleton/Skeleton';
import '../../styles/MonthlyPlan.scss';

const MonthlyPlan: React.FC = () => {
  const [fetchData, loading] = useRequest(async function () {});

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="mountly-plan">
      <Block.Header>
        <Block.Title>Mountly Plan</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="mountly-plan__content"
          loading={loading}
          skeleton={<MonthlyPlanSkeleton />}
        >
          <div className="mountly-plan__info">
            <p className="mountly-plan__status">Project finished</p>
            <ul className="mountly-plan__values">
              <li className="mountly-plan__value orange">
                <span>Target</span> <strong>80</strong>
              </li>
              <li className="mountly-plan__value green">
                <span>Done</span> <strong>72</strong>
              </li>
            </ul>
          </div>
          <div className="mountly-plan__progress">
            <div className="mountly-plan__progress-box">
              <ProgressBar
                className="mountly-plan__chart"
                data={targetData}
                width={152}
                height={152}
              />
              <ProgressBar
                className="mountly-plan__chart mountly-plan__chart_small"
                data={doneData}
                width={110}
                height={110}
              />
            </div>
          </div>
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default MonthlyPlan;
