import { NextRequest, NextResponse } from "next/server";
import { getConnection } from "@/lib/db";



// GET SINGLE CUSTOMER
export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>
  }
) {


  try {


    const { id } = await params;


    const pool = await getConnection();


    const result = await pool
      .request()

      .input(
        "Id",
        Number(id)
      )

      .query(`
        SELECT *
        FROM Customers
        WHERE Id = @Id
      `);



    if (result.recordset.length === 0) {


      return NextResponse.json(
        {
          message: "Customer Not Found",
        },
        {
          status: 404,
        }
      );

    }



    const customer = result.recordset[0];



    return NextResponse.json({

      id: customer.Id,

      name: customer.Name,

      email: customer.Email,

      phone: customer.Phone,

      address: customer.Address,

      status: customer.Status,

    });



  } catch(error) {


    console.log(error);



    return NextResponse.json(
      {
        message: "Database Error",
        error: String(error),
      },
      {
        status:500,
      }
    );


  }

}








// UPDATE CUSTOMER

export async function PUT(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id:string }>
  }
) {


  try {


    const { id } = await params;


    const body = await request.json();



    const pool = await getConnection();



    await pool
      .request()

      .input(
        "Id",
        Number(id)
      )

      .input(
        "Name",
        body.name
      )

      .input(
        "Email",
        body.email
      )

      .input(
        "Phone",
        body.phone
      )

      .input(
        "Address",
        body.address
      )

      .input(
        "Status",
        body.status
      )


      .query(`

        UPDATE Customers

        SET

          Name = @Name,

          Email = @Email,

          Phone = @Phone,

          Address = @Address,

          Status = @Status


        WHERE Id = @Id

      `);




    return NextResponse.json(
      {
        message:
        "Customer Updated Successfully",
      }
    );



  } catch(error) {


    console.log(error);



    return NextResponse.json(
      {
        message:"Update Failed",
        error:String(error),
      },
      {
        status:500,
      }
    );


  }

}
