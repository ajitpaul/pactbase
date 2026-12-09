import { Button } from "./components/ui/button";
import { WelcomeForm } from "./features/welcome/welcome-form";
import { usePreferences } from "./stores/preferences";

export function App() {
  const compact = usePreferences((state) => state.compact);
  const setCompact = usePreferences((state) => state.setCompact);
  return (
    <main className={compact ? "mx-auto max-w-xl p-4" : "mx-auto max-w-xl p-8"}>
      <h1 className="text-3xl font-semibold">Pactbase</h1>
      <p className="my-4">Build with context. Ship with confidence.</p>
      <Button aria-pressed={compact} onClick={() => setCompact(!compact)}>
        Compact layout
      </Button>
      <WelcomeForm />
    </main>
  );
}
