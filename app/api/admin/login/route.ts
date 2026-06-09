import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const [rows]: any = await db.query(
    "SELECT * FROM admins WHERE email=? AND password=?",
    [email, password]
  );

  if (rows.length > 0) {
    return NextResponse.json({
      success: true,
      admin: rows[0],
    });
  }

  return NextResponse.json({
    success: false,
    message: "Invalid email or password",
  });
}