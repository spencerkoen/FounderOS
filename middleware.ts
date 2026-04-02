import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = ["/", "/sales", "/projects", "/finance", "/docs", "/agents", "/automations", "/insights", "/settings"];

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (!protectedPaths.includes(path)) {
    return NextResponse.next();
  }

  const workspaceId = request.headers.get("x-workspace-id") ?? "ws_demo_northstar";
  const response = NextResponse.next();
  response.headers.set("x-workspace-id", workspaceId);
  return response;
}

export const config = {
  matcher: ["/", "/sales", "/projects", "/finance", "/docs", "/agents", "/automations", "/insights", "/settings"]
};
