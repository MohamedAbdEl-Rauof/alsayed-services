import { NextResponse } from "next/server";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  phone: z
    .string()
    .regex(/^0?5\d{8}$|^\+?9665\d{8}$/, "رقم جوال غير صحيح"),
  service: z.string().optional().default(""),
  district: z.string().optional().default(""),
  details: z.string().max(1000).optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "طلب غير صالح" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: z.flattenError(parsed.error).fieldErrors },
      { status: 422 }
    );
  }

  // TODO: wire to the WhatsApp Business API or an email/CRM service.
  //       For now we just log the lead so the form is functional end-to-end.
  console.info("[lead] new submission", {
    ...parsed.data,
    at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
