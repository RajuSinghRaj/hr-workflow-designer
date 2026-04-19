import { NextResponse } from "next/server";
import { ApiAutomatedAction } from "@/types";

export async function GET() {
  const actions: ApiAutomatedAction[] = [
    { id: "send_email", label: "Send Email", params: ["to", "subject"] },
    { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
    { id: "notify_slack", label: "Notify Slack Channel", params: ["channel", "message"] },
  ];

  return NextResponse.json(actions);
}
