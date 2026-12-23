import { submitAuth } from "../../../../lib/auth-api";

export async function POST(request: Request) {
  return submitAuth(request, "register");
}
