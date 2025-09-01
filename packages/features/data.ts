// packages/features/data.ts
import { db } from "utils/db";
import type { DefaultItemDoc, TripDoc, TripItemDoc } from "./types";

export async function updateDefaultItem(id: DefaultItemDoc["_id"], patch: Partial<DefaultItemDoc>) {
  const cur = (await db.get(id)) as DefaultItemDoc;
  await db.put({ ...cur, ...patch });
}

export async function removeDefaultItem(id: DefaultItemDoc["_id"]) {
  const cur = (await db.get(id)) as DefaultItemDoc;
  await db.remove(cur);
}