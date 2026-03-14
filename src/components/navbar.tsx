import Link from "next/link";

export function Navbar() {
  return (
    <header className="flex items-center justify-between h-14 px-10 bg-bg-page border-b border-border-primary">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-border-focus text-xl font-bold font-mono">
          {">"}
        </span>
        <span className="text-text-primary text-lg font-medium font-mono">
          devroast
        </span>
      </Link>

      <nav className="flex items-center gap-6">
        <Link
          href="/leaderboard"
          className="text-text-secondary text-[13px] font-mono hover:text-text-primary transition-colors"
        >
          leaderboard
        </Link>
      </nav>
    </header>
  );
}
