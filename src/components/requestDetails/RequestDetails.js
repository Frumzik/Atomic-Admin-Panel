import './RequestDetails.css';

export default function RequestDetails({ brief }) {
  const Row = ({ label, children }) => (
    <div className="brief__row">
      <div className="brief__label">{label}</div>
      <div className="brief__value">{children}</div>
    </div>
  );

  return (
    <div className="brief">
      <Row label="Фамилия:">{brief.lastName}</Row>
      <Row label="Имя:">{brief.firstName}</Row>
      <Row label="Категория:">{brief.category}</Row>
      <Row label="Реализация:">{brief.realization}</Row>
      <Row label="Описание:">{brief.description}</Row>
      <Row label="Планируемый бюджет:">{brief.budget}</Row>
      <Row label="Желаемая дата запуска:">{brief.launchDate}</Row>
      <Row label="Планируемое кол-во юзеров на старте:">{brief.users}</Row>
      <Row label="Время создания:">{brief.created}</Row>
    </div>
  );
}
