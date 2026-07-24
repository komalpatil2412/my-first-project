import { NextRequest, NextResponse } from "next/server";
import { getConnection } from "@/lib/db";


// GET ALL CUSTOMERS
export async function GET() {
  try {

    const pool = await getConnection();

    const result = await pool.request().query(`
      SELECT *
      FROM Customers
      ORDER BY Id DESC
    `);


    const customers = result.recordset.map((customer) => ({
      id: customer.Id,
      name: customer.Name,
      email: customer.Email,
      phone: customer.Phone,
      address: customer.Address,
      status: customer.Status,
    }));


    return NextResponse.json(customers);


  } catch (error) {


    console.error("DATABASE ERROR:", error);


    return NextResponse.json(
      {
        message: "Database Error",
        error: String(error),
      },
      {
        status: 500,
      }
    );

  }
}





// ADD CUSTOMER
export async function POST(
  request: NextRequest
) {

  try {


    const body = await request.json();


    const pool = await getConnection();


    await pool
      .request()

      .input("Name", body.name)
      .input("Email", body.email)
      .input("Phone", body.phone)
      .input("Address", body.address)
      .input("Status", body.status)

      .query(`
        INSERT INTO Customers
        (
          Name,
          Email,
          Phone,
          Address,
          Status
        )

        VALUES

        (
          @Name,
          @Email,
          @Phone,
          @Address,
          @Status
        )
      `);



    return NextResponse.json(
      {
        message: "Customer Added Successfully",
      },
      {
        status: 201,
      }
    );



  } catch (error) {


    console.error("POST ERROR:", error);


    return NextResponse.json(
      {
        message: "Failed to Add Customer",
        error: String(error),
      },
      {
        status: 500,
      }
    );


  }

}