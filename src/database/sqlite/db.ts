import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import path from 'node:path';

import * as schema from './schema';

const sqlite = new Database(
  path.join(process.cwd(), 'src/database/sqlite/ranking.db'),
  { readonly: true, fileMustExist: true }
);

export const db = drizzle(sqlite, { schema });
