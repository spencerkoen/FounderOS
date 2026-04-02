import { db } from "@/lib/db";

type LogEventInput = {
  workspaceId: string;
  eventType: string;
  actorType: string;
  actorId: string;
  subjectType: string;
  subjectId: string;
  payload?: Record<string, unknown>;
};

export async function logEvent(input: LogEventInput): Promise<void> {
  await db.eventLog.create({
    data: {
      workspaceId: input.workspaceId,
      eventType: input.eventType,
      actorType: input.actorType,
      actorId: input.actorId,
      subjectType: input.subjectType,
      subjectId: input.subjectId,
      payload: input.payload ? JSON.stringify(input.payload) : null
    }
  });
}
