type DeliveryResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "invalid-url" | "delivery-failed" };

type FetchLike = typeof fetch;

type ServiceBinding = {
  fetch: (input: string, init?: RequestInit) => Promise<Response>;
};

type CloudflareEnv = Record<string, unknown> & {
  LEAD_WEBHOOKS?: ServiceBinding;
  FORM_ROUTING_BEARER_TOKEN?: string;
};

async function getCloudflareEnv(): Promise<CloudflareEnv | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const context = await getCloudflareContext({ async: true });
    return (context.env ?? null) as CloudflareEnv | null;
  } catch {
    return null;
  }
}

function isPrivateHostname(rawHostname: string) {
  const hostname = rawHostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local") || hostname.endsWith(".internal")) return true;
  if (hostname === "::1" || hostname.startsWith("fc") || hostname.startsWith("fd") || hostname.startsWith("fe80:")) return true;
  const parts = hostname.split(".").map(Number);
  if (parts.length === 4 && parts.every((part) => Number.isInteger(part) && part >= 0 && part <= 255)) {
    return parts[0] === 10 || parts[0] === 127 || parts[0] === 0 ||
      (parts[0] === 169 && parts[1] === 254) ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168);
  }
  return false;
}

function isAllowedDestination(value: string) {
  try {
    const url = new URL(value);
    const protocolAllowed = url.protocol === "https:" ||
      (process.env.NODE_ENV !== "production" && url.protocol === "http:");
    return protocolAllowed && !url.username && !url.password && !isPrivateHostname(url.hostname);
  } catch {
    return false;
  }
}

export async function deliverToWebhook(
  environmentVariable: "LEAD_WEBHOOK_URL" | "PARTNER_WEBHOOK_URL",
  payload: Record<string, unknown>,
  fetcher?: FetchLike
): Promise<DeliveryResult> {
  const cloudflareEnv = fetcher ? null : await getCloudflareEnv();
  const envDestination = cloudflareEnv?.[environmentVariable];
  const destination = (typeof envDestination === "string" ? envDestination : process.env[environmentVariable])?.trim();
  if (!destination) return { ok: false, reason: "not-configured" };
  if (!isAllowedDestination(destination)) return { ok: false, reason: "invalid-url" };
  const token = cloudflareEnv?.FORM_ROUTING_BEARER_TOKEN || process.env.FORM_ROUTING_BEARER_TOKEN;
  const init: RequestInit = {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "user-agent": "Mozilla/5.0 (compatible; PlumbingHands-FormDelivery/1.0)",
      ...(token ? { authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  };
  // Prefer the service binding: a direct Worker-to-Worker call that
  // bypasses the public workers.dev fetch path entirely. Binding fetch
  // uses a synthetic host (only the path matters) and a minimal init —
  // cache/redirect/signal options can make binding fetch throw.
  const binding = cloudflareEnv?.LEAD_WEBHOOKS;
  if (binding && !fetcher) {
    try {
      const path = new URL(destination).pathname;
      const response = await binding.fetch(`https://lead-webhooks.internal${path}`, init);
      console.log(`formDelivery binding ${environmentVariable} status=${response.status}`);
      if (response.ok) return { ok: true };
    } catch (error) {
      console.log(`formDelivery binding ${environmentVariable} error=${error instanceof Error ? error.message : String(error)}`);
    }
    // Fall through to direct fetch.
  } else {
    console.log(`formDelivery binding ${environmentVariable} unavailable, direct fetch`);
  }
  try {
    const response = await (fetcher ?? fetch)(destination, init);
    console.log(`formDelivery direct ${environmentVariable} status=${response.status}`);
    return response.ok ? { ok: true } : { ok: false, reason: "delivery-failed" };
  } catch (error) {
    console.log(`formDelivery direct ${environmentVariable} error=${error instanceof Error ? error.message : String(error)}`);
    return { ok: false, reason: "delivery-failed" };
  }
}
