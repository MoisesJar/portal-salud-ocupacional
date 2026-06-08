const AlertBadge = ({ message, type }) => {
  return <div className={`badge badge-${type}`}>{message}</div>;
};

export default AlertBadge;
