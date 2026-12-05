import { exhibits } from '../shared/collection';
export function Exhibit({ index }: { index: number }) {
  const item = exhibits[index];
  return (
    <article
      style={{
        padding: 18,
        background: '#efe6d4',
        color: '#34352d',
        border: '1px solid #9c9786',
      }}
    >
      <img className="specimen" src={'/objects/' + index + '.svg'} alt="" />
      <h3>{item.name}</h3>
      <p>{item.note}</p>
    </article>
  );
}
