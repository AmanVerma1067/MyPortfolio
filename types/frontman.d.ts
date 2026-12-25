// Frontman 1.0.1 ships JavaScript only. Describe the two entry points used here.
declare module "@frontman-ai/nextjs" {
  import type { NextRequest, NextResponse } from "next/server"

  export function createMiddleware(options: { host: string }):
    (request: NextRequest) => Promise<NextResponse | undefined>
}

declare module "@frontman-ai/nextjs/Instrumentation" {
  import type { NodeSDKConfiguration } from "@opentelemetry/sdk-node"

  export function setup(): [
    NonNullable<NodeSDKConfiguration["logRecordProcessors"]>[number],
    NonNullable<NodeSDKConfiguration["spanProcessors"]>[number],
  ]
}
