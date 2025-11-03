// // src/app/api/customers/route.js

// export async function GET() {
//   // Ye demo data hai (baad me DB se bhi la sakte ho)
//   const customers = [
//     { id: 1, name: "Ali Khan", phone: "03001234567", city: "Karachi" },
//     { id: 2, name: "Sara Ahmed", phone: "03219876543", city: "Lahore" },
//     { id: 3, name: "Bilal Shah", phone: "03321234567", city: "Islamabad" },
//   ];

//   // Return JSON response
//   return Response.json({
//     success: true,
//     message: "Customer list fetched successfully",
//     data: customers,
//   });
// }





// src/app/api/customers/route.js
// import { db } from "@/lib/db";

// export async function GET() {
//   try {
//     // ✅ MySQL se data fetch karo
//     const [rows] = await db.query("SELECT id, name, phone, city FROM customers ORDER BY id DESC");

//     // ✅ Response bhejo
//     return Response.json({
//       success: true,
//       message: "Customer list fetched successfully from database",
//       data: rows,
//     });
//   } catch (error) {
//     console.error("Database Error:", error);
//     return Response.json(
//       { success: false, message: "Database connection failed", error: error.message },
//       { status: 500 }
//     );
//   }
// }





import { db } from "@/lib/db";

// ✅ GET - Fetch all customers
export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM customers ORDER BY id DESC");
    return Response.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    return Response.json({ success: false, message: "Database error" }, { status: 500 });
  }
}

// ✅ POST - Add new customer (with duplicate phone check)
export async function POST(req) {
  try {
    const { name, phone, city } = await req.json();

    // Simple validation
    if (!name || !phone || !city) {
      return Response.json({ success: false, message: "All fields required" }, { status: 400 });
    }

    // Insert or skip duplicate (phone is UNIQUE in DB)
    const [result] = await db.query(
      "INSERT IGNORE INTO customers (name, phone, city) VALUES (?, ?, ?)",
      [name, phone, city]
    );

    if (result.affectedRows === 0) {
      return Response.json({
        success: false,
        message: "Duplicate phone number — already exists",
      });
    }

    return Response.json({
      success: true,
      message: "Customer added successfully",
    });
  } catch (error) {
    console.error("Error adding customer:", error);
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
