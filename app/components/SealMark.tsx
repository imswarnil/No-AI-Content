/** The seal mark: NAC's own, and the one place besides the badge that is green. */
export function SealMark() {
  return (
    <svg className="nac-mark" viewBox="0 0 32 32" aria-hidden focusable="false">
      <rect width="32" height="32" rx="8" />
      <circle cx="16" cy="16" r="11.5" strokeWidth="1.6" strokeDasharray="3.1 2.2" />
      <path
        d="M16 8.6c2.5 0 4.1 3.4 4.1 6.6L16 20.4l-4.1-5.2c0-3.2 1.6-6.6 4.1-6.6Z"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M16 13.4v6" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export const REPO = "https://github.com/imswarnil/No-AI-Content";
