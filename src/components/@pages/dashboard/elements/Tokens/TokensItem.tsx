import clsx from 'clsx';
import { ethers } from 'ethers';

const TokensItem: React.FC<any> = ({
  price,
  amount,
  total,
  title,
  tokenAddress,
  fiatBalance,
  balance,
  token,
  active,
  className,
}) => {
  return (
    <li className={clsx('tokens-item', className, { active })} key={tokenAddress}>
      <div className="tokens-item__col tokens-item__col_price">
        <span>{!title ? token?.symbol || 'ETH' : 'Token'}</span>
      </div>
      <div className="tokens-item__col tokens-item__col_amount">
        <span>
          {!title ? !!fiatBalance && `$${fiatBalance.toLocaleString('en-US')}` : 'Value'}
        </span>
      </div>
      <div className="tokens-item__col tokens-item__col_total">
        <span>
          {!title
            ? ethers.utils
                .formatEther(balance || 0)
                .toString()
                .slice(0, 4) || ''
            : 'Balance'}
        </span>
      </div>
    </li>
  );
};

export default TokensItem;
