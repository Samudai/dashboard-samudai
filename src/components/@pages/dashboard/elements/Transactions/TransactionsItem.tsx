import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ethers } from 'ethers';
import { selectTokenCurrency } from 'store/features/common/slice';
import { useLazyGetDefaultProviderQuery } from 'store/services/Dashboard/dashboard';
import { useTypedSelector } from 'hooks/useStore';
import LinkIcon from 'ui/SVG/LinkIcon';

const TransactionsItem: React.FC<any> = ({
  transactionHash,
  submissionDate,
  value,
  isExecuted,
  chainId,
}) => {
  return (
    <li className="transactions-item" key={transactionHash}>
      <div className="transactions-item__col transactions-item__col_transaction">
        <h4 className="transactions-item__name">Gnosis Safe Transaction</h4>
        <p className="transactions-item__id">
          TX{' '}
          <span
            onClick={() =>
              window.open(`https://etherscan.io/tx/${transactionHash}`, '_blank')
            }
          >
            {!!transactionHash
              ? transactionHash.slice(0, 4) + '...' + transactionHash.slice(63)
              : ''}
          </span>
        </p>
      </div>
      <div className="transactions-item__col transactions-item__col_date">
        <p className="transactions-item__date">{submissionDate?.slice(0, 10) || ''}</p>
      </div>
      <div className="transactions-item__col transactions-item__col_sum">
        <p className="transactions-item__amount">
          {ethers.utils
            .formatEther(value || 0)
            .toString()
            .slice(0, 4) || ''}{' '}
          <strong>{chainId === 1 || chainId === 5 ? 'ETH' : 'MATIC'}</strong>
        </p>
      </div>
      <div className="transactions-item__col transactions-item__col_status">
        <div className="transactions-item__status">
          {isExecuted && <span style={{ color: '#b2ffc3' }}>Successful</span>}
          {!isExecuted && <span style={{ color: '#fdc087' }}>Pending</span>}
        </div>
      </div>
    </li>
  );
};

export default TransactionsItem;
