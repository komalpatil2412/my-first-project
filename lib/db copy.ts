import sql from "mssql";

const config = {
  user: "sa",
  password: "sql@123", // Replace with your actual sa password
  server: "localhost",
  port: 52915,
  database: "CustomerManagementDB",

  options: {
    trustServerCertificate: true,
    encrypt: false,
  },
};

async function testConnection() {
  try {
    console.log("🔄 Connecting to SQL Server...");

    const pool = await sql.connect(config);

    console.log("✅ Connected Successfully!");

    const result = await pool.request().query("SELECT * FROM Customers");

    console.log(result.recordset);

    await pool.close();
  } catch (err) {
    console.error("❌ Connection Failed");
    console.error(err);
  }
}

testConnection();