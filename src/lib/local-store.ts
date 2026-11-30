import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { demoMode } from "./env";
import type { Lead, Order } from "./types";

type Db = {
  leads: (Lead & { createdAt: string })[];
  orders: Order[];
  enrollments: { userId: string; courseId: string; createdAt: string }[];
};

const dir = path.join(process.cwd(), ".data");
const file = path.join(dir, "db.json");
let queue: Promise<unknown> = Promise.resolve();

export async function readDb(): Promise<Db> {
  if (!demoMode) throw new Error("The local store is only available in demo mode.");
  try {
    return JSON.parse(await readFile(file, "utf8")) as Db;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { leads: [], orders: [], enrollments: [] };
  }
}

/** Serialises writes so concurrent requests do not overwrite each other. */
export function updateDb<T>(change: (db: Db) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb();
    const result = change(db);
    await mkdir(dir, { recursive: true });
    await writeFile(file, JSON.stringify(db, null, 2));
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}
