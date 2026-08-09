/**
 * Original geometric smile-mark for Hey Mr Smile. Replace this file with a
 * final logomark when one is available — keep the `viewBox` and root
 * `<svg>` props so existing usages (Logo, Footer, favicon) continue to work.
 */
export function SmileMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="21" cy="24" r="3.4" fill="currentColor" />
      <circle cx="43" cy="24" r="3.4" fill="currentColor" />
      <path
        d="M14 34C14 34 20 46 32 46C44 46 50 34 50 34"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
