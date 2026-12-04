import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactFormSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await prisma.contactMessage.create({ data: parsed.data });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "خطا در ثبت پیام" }, { status: 500 });
  }
}