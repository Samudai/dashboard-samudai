import RoundedDollarIcon from 'ui/SVG/RoundedDollarIcon';

const TransactionsItem: React.FC<any> = ({
  idx,
  name,
  datestamp,
  amount,
  status,
}) => {
  return (
    <li className="transactions-item" key={idx}>
      <div className="transactions-item__col transactions-item__col_transaction">
        <div className="transactions-item__logo">
          <RoundedDollarIcon />
        </div>
        <div className="transactions-item__transaction">
          <h4 className="transactions-item__name">{name}</h4>
          <p className="transactions-item__id">AD {idx}</p>
        </div>
      </div>
      <div className="transactions-item__col transactions-item__col_date">
        <p className="transactions-item__date">{datestamp}</p>
      </div>
      <div className="transactions-item__col transactions-item__col_sum">
        <p className="transactions-item__amount">
          -{amount} <strong>USD</strong>
        </p>
      </div>
      <div className="transactions-item__col transactions-item__col_status">
        <div className="transactions-item__status">{status}</div>
      </div>
    </li>
  );
};

export default TransactionsItem;
