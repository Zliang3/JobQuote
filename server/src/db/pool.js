import pg from "pg";

// Owner: Arman (A2). Shared database connection.
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

export default pool;
