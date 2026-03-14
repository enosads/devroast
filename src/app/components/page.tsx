import { AnalysisCard } from "@/components/ui/analysis-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { DiffLine } from "@/components/ui/diff-line";
import { LeaderboardRow } from "@/components/ui/leaderboard-row";
import { ScoreRing } from "@/components/ui/score-ring";
import { SectionTitle } from "@/components/ui/section-title";
import { ToggleShowcase } from "./toggle-showcase";

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`;

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-bg-page p-10 font-mono">
      <div className="mx-auto max-w-3xl flex flex-col gap-12">
        <h1 className="text-text-primary font-bold text-2xl">
          {"// "}
          <span className="text-border-focus">UI</span> Components
        </h1>

        {/* SectionTitle */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="section_title" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Examples
            </span>

            <div className="flex flex-col gap-4">
              <SectionTitle title="detailed_analysis" />
              <SectionTitle title="code_block" />
              <SectionTitle title="leaderboard" />
            </div>
          </div>
        </section>

        {/* Button */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="button" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Variants
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary">$ roast_my_code</Button>
              <Button variant="secondary">$ share_roast</Button>
              <Button variant="link">{"$ view_all >>"}</Button>
            </div>
          </div>

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Sizes
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary" size="default">
                $ default
              </Button>
              <Button variant="primary" size="sm">
                $ sm
              </Button>
              <Button variant="primary" size="xs">
                $ xs
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              States
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary">$ enabled</Button>
              <Button variant="primary" disabled>
                $ disabled
              </Button>
              <Button variant="secondary">$ enabled</Button>
              <Button variant="secondary" disabled>
                $ disabled
              </Button>
            </div>
          </div>
        </section>

        {/* Badge */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="badge_status" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Variants
            </span>

            <div className="flex flex-wrap items-center gap-6">
              <Badge variant="critical">critical</Badge>
              <Badge variant="warning">warning</Badge>
              <Badge variant="good">good</Badge>
            </div>
          </div>

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Usage Examples
            </span>

            <div className="flex flex-wrap items-center gap-6">
              <Badge variant="critical">needs_serious_help</Badge>
              <Badge variant="warning">could_be_better</Badge>
              <Badge variant="good">approved</Badge>
            </div>
          </div>
        </section>

        {/* Toggle */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="toggle" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              States
            </span>

            <ToggleShowcase />
          </div>
        </section>

        {/* DiffLine */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="diff_line" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Variants
            </span>

            <div className="flex flex-col overflow-hidden rounded-lg border border-border">
              <DiffLine type="removed" code="var total = 0;" />
              <DiffLine type="added" code="const total = 0;" />
              <DiffLine
                type="context"
                code="for (let i = 0; i < items.length; i++) {"
              />
            </div>
          </div>
        </section>

        {/* CodeBlock */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="code_block" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              With Filename
            </span>

            <CodeBlock
              code={sampleCode}
              language="javascript"
              filename="calculate.js"
            />
          </div>

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Without Filename
            </span>

            <CodeBlock
              code={`const greet = (name: string) => {
  console.log(\`Hello, \${name}!\`);
};`}
              language="typescript"
            />
          </div>
        </section>

        {/* ScoreRing */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="score_ring" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Example
            </span>

            <ScoreRing score={3.5} />
          </div>
        </section>

        {/* AnalysisCard */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="analysis_card" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Severity Variants
            </span>

            <div className="flex flex-col gap-4">
              <AnalysisCard.Root>
                <Badge variant="critical">critical</Badge>
                <AnalysisCard.Title>
                  using var instead of const/let
                </AnalysisCard.Title>
                <AnalysisCard.Description>
                  the var keyword is function-scoped rather than block-scoped,
                  which can lead to unexpected behavior and bugs. modern
                  javascript uses const for immutable bindings and let for
                  mutable ones.
                </AnalysisCard.Description>
              </AnalysisCard.Root>

              <AnalysisCard.Root>
                <Badge variant="warning">warning</Badge>
                <AnalysisCard.Title>
                  no error handling in async function
                </AnalysisCard.Title>
                <AnalysisCard.Description>
                  async functions should always include proper error handling
                  with try/catch blocks to prevent unhandled promise rejections.
                </AnalysisCard.Description>
              </AnalysisCard.Root>

              <AnalysisCard.Root>
                <Badge variant="good">good</Badge>
                <AnalysisCard.Title>
                  proper use of semantic HTML
                </AnalysisCard.Title>
                <AnalysisCard.Description>
                  the codebase makes good use of semantic HTML elements,
                  improving accessibility and SEO performance.
                </AnalysisCard.Description>
              </AnalysisCard.Root>
            </div>
          </div>
        </section>

        {/* LeaderboardRow */}
        <section className="flex flex-col gap-6">
          <SectionTitle title="leaderboard_row" />

          <div className="flex flex-col gap-4 border border-border rounded-lg p-6 bg-bg-surface">
            <span className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
              Score Colors
            </span>

            <div className="flex flex-col">
              <LeaderboardRow.Root>
                <LeaderboardRow.Rank>1</LeaderboardRow.Rank>
                <LeaderboardRow.Score className="text-red">
                  2.1
                </LeaderboardRow.Score>
                <LeaderboardRow.Code>
                  <span className="text-text-primary text-xs">
                    {"function calculateTotal(items) { var total = 0; ..."}
                  </span>
                </LeaderboardRow.Code>
                <LeaderboardRow.Language>javascript</LeaderboardRow.Language>
              </LeaderboardRow.Root>

              <LeaderboardRow.Root>
                <LeaderboardRow.Rank>2</LeaderboardRow.Rank>
                <LeaderboardRow.Score className="text-amber">
                  4.8
                </LeaderboardRow.Score>
                <LeaderboardRow.Code>
                  <span className="text-text-primary text-xs">
                    {
                      "async function fetchData() { const res = await fetch(url) ..."
                    }
                  </span>
                </LeaderboardRow.Code>
                <LeaderboardRow.Language>typescript</LeaderboardRow.Language>
              </LeaderboardRow.Root>

              <LeaderboardRow.Root>
                <LeaderboardRow.Rank>3</LeaderboardRow.Rank>
                <LeaderboardRow.Score className="text-border-focus">
                  7.3
                </LeaderboardRow.Score>
                <LeaderboardRow.Code>
                  <span className="text-text-primary text-xs">
                    {"const memoized = useMemo(() => compute(data), [data])"}
                  </span>
                </LeaderboardRow.Code>
                <LeaderboardRow.Language>typescript</LeaderboardRow.Language>
              </LeaderboardRow.Root>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
