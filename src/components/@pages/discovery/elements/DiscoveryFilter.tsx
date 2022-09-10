import { useEffect, useRef, useState } from 'react';
import { Roles } from 'types/User';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import InputRange from 'ui/@form/InputRange/InputRange';
import { DiscoveryFilterType, DiscoveryTeamSize, filterTeamSizes } from '../utils';
import styles from '../styles/DiscoveryFilter.module.scss';

const formatRangeValue = (value: number) => {
  if (value < 1000) return value;
  return (value / 1000).toFixed(0) + 'K';
};

interface DiscoveryFilterMeta {
  rangeBounty: {
    min: number;
    max: number;
  };
}

interface DiscoveryFilterProps {
  active: boolean;
  role: Roles;
  filter: DiscoveryFilterType;
  meta: DiscoveryFilterMeta;
  setFilter: (filter: DiscoveryFilterType) => void;
  clearFilter: () => void;
  onClose: () => void;
}

const DiscoveryFilter: React.FC<DiscoveryFilterProps> = ({
  role,
  filter,
  active,
  setFilter,
  meta,
  clearFilter,
  onClose,
}) => {
  const [bounty, setBounty] = useState(filter.bounty);
  const [teamSize, setTeamSize] = useState(filter.teamSize);
  const cleared = useRef(false);

  const handleClearValue = () => {
    cleared.current = true;
    onClose();
    clearFilter();
  };

  const handleToggleSize = (size: DiscoveryTeamSize) => {
    if (teamSize.some((s) => s.name === size.name)) {
      setTeamSize(teamSize.filter((s) => s.name !== size.name));
    } else {
      setTeamSize([...teamSize, size]);
    }
  };

  const handleChangeBounty = (bounty: DiscoveryFilterMeta['rangeBounty']) => {
    setBounty(bounty);
  };

  useEffect(() => {
    return () => {
      if (!cleared.current) {
        setFilter({ ...filter, bounty, teamSize, isAll: false });
      }
    };
  }, [active]);

  return (
    <div className={styles.root}>
      <header className={styles.head}>
        <h3 className={styles.headTitle}>Filters</h3>
        <button className={styles.headClear} onClick={handleClearValue}>
          Clear All
        </button>
      </header>
      {role === Roles.ADMIN && (
        <div className={styles.body}>
          <h4 className={styles.title}>Total Bounty</h4>
          <InputRange
            className={styles.adminRange}
            min={meta.rangeBounty.min}
            max={meta.rangeBounty.max}
            valueMin={bounty.min}
            valueMax={bounty.max}
            onChange={handleChangeBounty}
            beforeNode={({ min, max }) => (
              <div className={styles.adminRangeValues}>
                <span>{formatRangeValue(min)}$</span>
                <span>{formatRangeValue(max)}$</span>
              </div>
            )}
          />
          <div className={styles.adminTeam}>
            <h4 className={styles.title}>Team Size</h4>
            <ul className={styles.adminTeamList}>
              {filterTeamSizes.map((size) => (
                <li
                  className={styles.adminTeamItem}
                  onClick={handleToggleSize.bind(null, size)}
                  key={size.name}
                >
                  <Checkbox
                    active={teamSize.some((s) => s.name === size.name)}
                    className={styles.adminTeamCheckbox}
                  />
                  <p className={styles.adminTeamName}>{size.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {role !== Roles.ADMIN && <div className={styles.body}></div>}
    </div>
  );
};

export default DiscoveryFilter;
