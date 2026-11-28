import { IconFeatureCheck } from '../services/ServiceIcons.jsx';

export function MiniList({ items, className, style }) {
  return (
    <ul className={className ? `mini-list ${className}` : 'mini-list'} style={style}>
      {items.map((text) => (
        <li key={text}>
          <IconFeatureCheck />
          {text}
        </li>
      ))}
    </ul>
  );
}