import { NextResponse } from "next/server";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email()
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = newsletterSchema.parse(json);

    return NextResponse.json({
      ok: true,
      message: `${payload.email} has been added to the newsletter list.`
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Please enter a valid email address."
      },
      { status: 400 }
    );
  }
}
