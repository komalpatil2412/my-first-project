import sql from "mssql";

const config: sql.config = {
  user: "sa",
  password: "sql@123",
  server: "localhost",
  port: 52915,
  database: "CustomerManagementDB",

  options: {
    trustServerCertificate: true,
    encrypt: false,
  },
};

let pool: sql.ConnectionPool;

export async function getConnection(): Promise<sql.ConnectionPool> {
  try {
    if (!pool) {
      pool = await sql.connect(config);
      console.log("✅ Database Connected");
    }

    return pool;
  } catch (error) {
    console.error("❌ Database Connection Error:", error);
    throw error;
  }
}