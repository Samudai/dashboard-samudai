import clsx from 'clsx';
import { BigNumber, ethers } from 'ethers';
import { cutText } from 'utils/format';
import { numFormatter } from 'utils/utils';
import './tokens-item.scss'

export const TokensItem: React.FC<any> = ({
    title,
    tokenAddress,
    fiatBalance,
    balance,
    token,
    active,
    className,
}) => {
    return (
        <li
            className={clsx('tokens-item', title && 'tokens-item_title', className, { active })}
            key={tokenAddress}
        >
            <div className="tokens-item__col tokens-item__col_price">
                <span>
                    {!title ? (token?.symbol && cutText(token?.symbol, 5)) || 'ETH' : 'Token'}
                </span>
            </div>
            <div className="tokens-item__col tokens-item__col_amount" style={{ textAlign: 'left' }}>
                <span>
                    {!title ? !!fiatBalance && `$${numFormatter(Number(fiatBalance))}` : 'Value'}
                </span>
            </div>
            <div className="tokens-item__col tokens-item__col_total" style={{ textAlign: 'left' }}>
                <span style={{ marginLeft: '13px' }}>
                    {!title
                        ? parseFloat(
                              ethers.utils.formatUnits(
                                  BigNumber.from(balance),
                                  !!token ? token.decimals : 18
                              )
                          ).toFixed(2) || ''
                        : 'Balance'}
                </span>
            </div>
        </li>
    );
};
