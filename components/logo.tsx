/* The pixel wordmark from the Steam library logo. The dark variant swaps the
   black wordmark for paper so it reads on ink; the orange V tile stays. */
export function Logo({ className = 'h-6' }: { className?: string }) {
  return (
    <>
      <img src="/logo.png" alt="VPuppet" className={`${className} w-auto dark:hidden`} />
      <img src="/logo-dark.png" alt="VPuppet" className={`${className} w-auto hidden dark:block`} />
    </>
  );
}
