export interface StandaloneConfig {
  deploymentUrl: string;
  assistantId: string;
  langsmithApiKey?: string;
}

const CONFIG_KEY = "deep-agent-config";

export function getConfig(): StandaloneConfig | null {
  if (typeof window === "undefined") return null;

  const stored = localStorage.getItem(CONFIG_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function saveConfig(config: StandaloneConfig): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

/** LangGraph Cloud / LangSmith: local Settings, then NEXT_PUBLIC_LANGSMITH_API_KEY (e.g. on Vercel). */
export function getLangSmithApiKey(): string {
  const fromEnv = process.env.NEXT_PUBLIC_LANGSMITH_API_KEY || "";
  if (typeof window === "undefined") return fromEnv;
  return getConfig()?.langsmithApiKey || fromEnv || "";
}
