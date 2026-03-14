import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 bg-[#0A0A0A]">
      <div className="flex flex-col items-center gap-4 border border-[#2A2A2A] p-8 rounded-lg bg-[#0F0F0F]">
        <h1 className="text-[#FAFAFA] font-mono font-bold text-xl mb-4">
          Button Variants
        </h1>

        <div className="flex flex-col gap-4 items-center">
          <Button variant="primary" size="default">
            $ roast_my_code
          </Button>

          <Button variant="secondary" size="sm">
            $ share_roast
          </Button>

          <Button variant="link" size="xs">
            $ view_all &gt;&gt;
          </Button>
        </div>
      </div>
    </main>
  );
}
