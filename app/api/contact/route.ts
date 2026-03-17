import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(20)
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = contactSchema.parse(json);

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${payload.name}. We have received your message about "${payload.subject}" and will respond soon.`
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Please complete all form fields before submitting."
      },
      { status: 400 }
    );
  }
}
