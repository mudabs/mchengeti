import { company } from "../lib/company";

const icons = {
  Facebook: (
    <path
      d="M14 8.5h2.5V5H14c-2.5 0-4 1.6-4 4v2H7.5v3.5H10V21h3.5v-6.5h2.6l.6-3.5h-3.2V9.3c0-.5.2-.8.5-.8Z"
      fill="currentColor"
    />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.9" cy="7.1" r="1.1" fill="currentColor" stroke="none" />
    </g>
  ),
  TikTok: (
    <path
      d="M16.2 3h-3.1v12.1a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.4a5.8 5.8 0 1 0 5 5.7V8.9a7 7 0 0 0 4 1.3V7.1a4 4 0 0 1-4.1-4.1Z"
      fill="currentColor"
    />
  ),
  LinkedIn: (
    <path
      d="M4 9h3.4v11H4V9Zm1.7-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM9.6 9h3.2v1.5c.5-.9 1.6-1.8 3.3-1.8 3.4 0 4 2.2 4 5.1V20h-3.4v-5.5c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V20H9.6V9Z"
      fill="currentColor"
    />
  ),
};

export default function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Social media">
      {company.social.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              {icons[name]}
            </svg>
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
