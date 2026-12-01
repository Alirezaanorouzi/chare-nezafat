import { NextResponse } from "next/server";
import { isStaticPreview } from "@/lib/deploy-mode";
import { prisma } from "@/lib/prisma";
import { contactFormSchema } from "@/lib/validators";

export async function POST(request: Request) {
  if (isStaticPreview()) {
    return NextResponse.json(
      {
        ok: true,
        preview: true,
        message:
          "نسخه آزمایشی: پیام ذخیره نشد. برای ثبت درخواست با شماره تماس یا واتساپ ارتباط بگیرید.",
      },
      { status: 200 }
    );
  }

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