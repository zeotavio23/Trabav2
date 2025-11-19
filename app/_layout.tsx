// app/_layout.tsx
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { runMigrations } from "./_lib/migrations";

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        await runMigrations();
      } catch (err) {
        console.log("Erro nas migrations:", err);
      } finally {
        setReady(true);
      }
    }
    init();
  }, []);

  if (!ready) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
