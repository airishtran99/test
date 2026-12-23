import { NextResponse } from "next/server";
import { normalizePhone, validateTrial, type TrialInput } from "@/lib/trial";

/**
 * Nhận đăng ký học thử.
 * TODO: kết nối backend thật — ví dụ gửi email (Resend/Nodemailer),
 * ghi Google Sheets, đẩy vào CRM, hoặc nhắn Zalo OA / Telegram bot.
 */
export async function POST(req: Request) {
  let body: TrialInput;
  try {
    body = (await req.json()) as TrialInput;
  } catch {
    return NextResponse.json({ ok: false, message: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  // Bot điền ô bẫy → giả vờ thành công, không lưu gì
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateTrial(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const lead = {
    name: body.name.trim(),
    phone: normalizePhone(body.phone),
    email: body.email?.trim() || null,
    audience: body.audience,
    course: body.course || null,
    slots: Array.isArray(body.slots) ? body.slots.slice(0, 4) : [],
    note: body.note?.trim().slice(0, 500) || null,
    createdAt: new Date().toISOString(),
  };

  // Tạm thời chỉ ghi ra log server (terminal chạy `npm run dev`).
  console.info("[Đăng ký học thử]", lead);

  return NextResponse.json({ ok: true });
}
