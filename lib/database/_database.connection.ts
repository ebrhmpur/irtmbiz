import { Pool } from "pg";

interface MockQueryResult {
  rows: Record<string, unknown>[];
  rowCount: number;
}

interface MockPoolClient {
  query: (...args: unknown[]) => Promise<MockQueryResult>;
  release: () => void;
}

const createMockPool = () => ({
  query: async (): Promise<MockQueryResult> => ({ rows: [], rowCount: 0 }),
  connect: async (): Promise<MockPoolClient> => ({
    query: async (): Promise<MockQueryResult> => ({ rows: [], rowCount: 0 }),
    release: () => {},
  }),
  end: async () => {},
  on: () => {},
});

let database_postgres_pool: Pool;
let isDatabaseConfigured = false;

try {
  if (process.env.DATABASE_URL) {
    database_postgres_pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    isDatabaseConfigured = true;
  } else if (process.env.DATABASE_HOST) {
    database_postgres_pool = new Pool({
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT) || 5432,
      user: process.env.DATABASE_USER || "",
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME || "",
    });
    isDatabaseConfigured = true;
  } else {
    console.warn("[AI Studio] Database not connected — mock active");
    database_postgres_pool = createMockPool() as unknown as Pool;
  }
} catch {
  console.warn("[AI Studio] Database not connected — mock active");
  database_postgres_pool = createMockPool() as unknown as Pool;
}

export { database_postgres_pool, isDatabaseConfigured };
