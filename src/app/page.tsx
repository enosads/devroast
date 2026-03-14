import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LeaderboardRow } from "@/components/ui/leaderboard-row";
import { SectionTitle } from "@/components/ui/section-title";
import { HomeEditor } from "./home-actions";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-10 pt-20 pb-0 gap-8">
      {/* Hero Title */}
      <div className="flex flex-col items-center gap-3">
        <h1 className="flex items-center gap-3">
          <span className="text-border-focus text-4xl font-bold">$</span>
          <span className="text-text-primary text-4xl font-bold">
            paste your code. get roasted.
          </span>
        </h1>
        <p className="text-text-secondary text-sm">
          {"// "}drop your code below and we&apos;ll rate it — brutally honest
          or full roast mode
        </p>
      </div>

      {/* Code Editor + Actions Bar */}
      <HomeEditor />

      {/* Footer Stats */}
      <div className="flex items-center justify-center gap-6">
        <span className="text-text-tertiary text-xs">2,847 codes roasted</span>
        <span className="text-text-tertiary text-xs">&middot;</span>
        <span className="text-text-tertiary text-xs">avg score: 4.2/10</span>
      </div>

      {/* Spacer */}
      <div className="h-[60px]" />

      {/* Leaderboard Preview */}
      <section className="flex flex-col gap-6 w-full max-w-[960px]">
        {/* Title Row */}
        <div className="flex items-center justify-between">
          <SectionTitle title="shame_leaderboard" />
          <Link href="/leaderboard">
            <Button variant="link" size="xs">
              {"$ view_all >>"}
            </Button>
          </Link>
        </div>

        {/* Subtitle */}
        <p className="text-text-tertiary text-[13px]">
          {"// "}the worst code on the internet, ranked by shame
        </p>

        {/* Table */}
        <div className="flex flex-col border border-border-primary">
          {/* Table Header */}
          <div className="flex items-center bg-bg-surface h-10 px-5 border-b border-border-primary">
            <span className="w-[50px] text-text-tertiary text-xs font-medium">
              #
            </span>
            <span className="w-[70px] text-text-tertiary text-xs font-medium">
              score
            </span>
            <span className="flex-1 text-text-tertiary text-xs font-medium">
              code
            </span>
            <span className="w-[100px] text-text-tertiary text-xs font-medium text-right">
              lang
            </span>
          </div>

          {/* Row 1 */}
          <LeaderboardRow.Root>
            <LeaderboardRow.Rank className="text-amber">1</LeaderboardRow.Rank>
            <LeaderboardRow.Score className="text-red">
              1.2
            </LeaderboardRow.Score>
            <LeaderboardRow.Code>
              <span className="text-text-primary text-xs">
                {'eval(prompt("enter code"))'}
              </span>
              <span className="text-text-primary text-xs">
                document.write(response)
              </span>
              <span className="text-[#8B8B8B] text-xs">
                {"// trust the user lol"}
              </span>
            </LeaderboardRow.Code>
            <LeaderboardRow.Language>javascript</LeaderboardRow.Language>
          </LeaderboardRow.Root>

          {/* Row 2 */}
          <LeaderboardRow.Root>
            <LeaderboardRow.Rank>2</LeaderboardRow.Rank>
            <LeaderboardRow.Score className="text-red">
              1.8
            </LeaderboardRow.Score>
            <LeaderboardRow.Code>
              <span className="text-text-primary text-xs">
                {"if (x == true) { return true; }"}
              </span>
              <span className="text-text-primary text-xs">
                {"else if (x == false) { return false; }"}
              </span>
              <span className="text-text-primary text-xs">
                {"else { return !false; }"}
              </span>
            </LeaderboardRow.Code>
            <LeaderboardRow.Language>typescript</LeaderboardRow.Language>
          </LeaderboardRow.Root>

          {/* Row 3 */}
          <LeaderboardRow.Root className="border-b-0">
            <LeaderboardRow.Rank>3</LeaderboardRow.Rank>
            <LeaderboardRow.Score className="text-red">
              2.1
            </LeaderboardRow.Score>
            <LeaderboardRow.Code>
              <span className="text-text-primary text-xs">
                SELECT * FROM users WHERE 1=1
              </span>
              <span className="text-[#8B8B8B] text-xs">
                -- TODO: add authentication
              </span>
            </LeaderboardRow.Code>
            <LeaderboardRow.Language>sql</LeaderboardRow.Language>
          </LeaderboardRow.Root>
        </div>

        {/* Fade Hint */}
        <div className="flex justify-center py-4 gap-1">
          <span className="text-text-tertiary text-xs">
            showing top 3 of 2,847 &middot;
          </span>
          <Link
            href="/leaderboard"
            className="text-text-tertiary text-xs hover:text-text-secondary transition-colors"
          >
            view full leaderboard {">>"}
          </Link>
        </div>
      </section>

      {/* Bottom Padding */}
      <div className="h-[60px]" />
    </main>
  );
}
