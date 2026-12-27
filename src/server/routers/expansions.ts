import { db } from '../../database/sqlite/db';
import { publicProcedure, router } from '../trpc';

export const expansionsRouter = router({
  getAll: publicProcedure.query(async () => {
    return await db.query.expansion.findMany({
      with: { raid: { orderBy: (raid, { asc }) => [asc(raid.name)] } },
      orderBy: (expansion, { desc }) => [desc(expansion.id)],
    });
  }),
});
