import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Pingback/XML-RPC stays disabled (Next.js site, no WordPress): answer
// /xmlrpc.php with 403 instead of the generic 404. No endpoint is added.
export function middleware(_request: NextRequest) {
  return new NextResponse("Forbidden", { status: 403 });
}

export const config = { matcher: ["/xmlrpc.php"] };
