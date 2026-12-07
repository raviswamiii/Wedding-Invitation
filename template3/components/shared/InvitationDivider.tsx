export default function InvitationDivider() {
  return (
    <div className="invitation-divider" aria-hidden="true">
      <span className="invitation-divider__line" />
      <svg
        className="invitation-divider__lotus"
        viewBox="0 0 40 32"
        fill="none"
      >
        <path
          d="M20 5c-2 6-5 9-11 11 3 5 7 6 11 4-4 2-7 5-8 8 4 1 7-1 8-4 1 3 4 5 8 4-1-3-4-6-8-8 4 2 8 1 11-4-6-2-9-5-11-11Z"
          fill="currentColor"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.2"
        />
        <path d="M10 28h20" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="invitation-divider__line" />
    </div>
  );
}
