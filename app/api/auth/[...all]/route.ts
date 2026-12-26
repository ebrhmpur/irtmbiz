import { auth } from "@/lib/auth/auth.init";
import { isDatabaseConfigured } from "@/lib/database/_database.connection";
import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";

const handlers = toNextJsHandler(auth);

const offlineResponse = () =>
  NextResponse.json(
    { error: "Service temporarily unavailable (database offline)" },
    { status: 503 },
  );

const GET = (req: Request) =>
  isDatabaseConfigured ? handlers.GET(req) : offlineResponse();

const POST = (req: Request) =>
  isDatabaseConfigured ? handlers.POST(req) : offlineResponse();

export { POST, GET };
