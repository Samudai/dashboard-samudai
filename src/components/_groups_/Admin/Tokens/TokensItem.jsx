import React from 'react';
import cn from 'classnames';

const TokensItem = ({
  idx, price, amount, total, active, className
}) => {
  return (
    <li className={cn("tokens-item", className, {active})} key={idx}>
      <div className="tokens-item__col tokens-item__col_price">
        <span>{price}</span>
      </div>
      <div className="tokens-item__col tokens-item__col_amount">
        <span>{amount}</span>
      </div>
      <div className="tokens-item__col tokens-item__col_total">
        <span>{total}</span>
      </div>
    </li>
  );
}

export default TokensItem;