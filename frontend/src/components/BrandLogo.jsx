import { useId } from 'react';
import { Link } from 'react-router-dom';

export function BrandLogo({ to = '/', className = '', onClick }) {
  const gradId = useId().replace(/:/g, '');

  const inner = (
    <>
      <svg className="brand-mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="44" y2="44">
            <stop offset="0" stopColor="#00F5D4" />
            <stop offset=".55" stopColor="#10B981" />
            <stop offset="1" stopColor="#7B2CBF" />
          </linearGradient>
        </defs>
        <path
          d="M22 3 40 13v18L22 41 4 31V13L22 3Z"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M22 11.5 32 17.5v9L22 32.5 12 26.5v-9l10-6Z"
          fill={`url(#${gradId})`}
          opacity=".22"
        />
        <path
          d="m15.5 22.5 4.5 4.5 8.5-9"
          stroke={`url(#${gradId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-name">
        ALKARA<span className="grad">TECH</span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`brand ${className}`} aria-label="AlkaraTech — home" onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <span className={`brand ${className}`}>
      {inner}
    </span>
  );
}