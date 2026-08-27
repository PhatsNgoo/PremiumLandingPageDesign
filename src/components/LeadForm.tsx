import { useCallback, useState } from "react";
import { Reveal } from "./Reveal";
import {
  getVerifiedPhone,
  OtpVerificationModal,
  useVerifiedPhonePrefill,
} from "./OtpVerificationModal";

/** Form thu lead dùng chung — mục tiêu chuyển đổi traffic thành người dùng HouseNow. */
export function LeadForm({
  id,
  title,
  subtitle,
}: {
  id: string;
  title: string;
  subtitle: string;
}) {
  const [form, setForm] = useState({ name: "", phone: "", time: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [otpOpen, setOtpOpen] = useState(false);
  const prefillPhone = useCallback(
    (phone: string) => setForm((current) => ({ ...current, phone })),
    [],
  );
  useVerifiedPhonePrefill(prefillPhone);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập họ tên.";
    if (!/^(0|\+84)\d{9}$/.test(form.phone.trim())) e.phone = "Số điện thoại không hợp lệ (10 số).";
    if (!form.time) e.time = "Vui lòng chọn thời gian liên hệ.";
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    if (getVerifiedPhone() === form.phone.trim()) {
      completeSubmit();
      return;
    }
    setOtpOpen(true);
  };

  const completeSubmit = () => {
    setOtpOpen(false);
    setPhase("submitting");
    setTimeout(() => setPhase(form.phone.endsWith("0000") ? "error" : "success"), 1100);
  };

  const field = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const inputClass = (k: string) =>
    `w-full rounded-xl border bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-bronze ${
      errors[k] ? "border-red-400" : "border-line"
    }`;

  return (
    <section id={id} className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
      <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-champagne-light via-cream to-champagne/70 p-6 md:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-bronze">HouseNow · Đăng ký tư vấn</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">{title}</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-espresso/70">{subtitle}</p>
          </Reveal>

          <Reveal delay={120}>
            {phase === "success" ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-cream/80 p-8 text-center backdrop-blur">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-2xl text-cream">✓</span>
                <p className="mt-4 font-display text-2xl text-espresso">Đã gửi yêu cầu thành công!</p>
                <p className="mt-2 text-sm text-espresso/65">
                  Cảm ơn {form.name.split(" ").slice(-1)[0] || "bạn"}, môi giới HouseNow sẽ liên hệ với bạn sớm nhất.
                </p>
                <button
                  onClick={() => {
                    setForm({ name: "", phone: "", time: "" });
                    setPhase("idle");
                  }}
                  className="mt-6 rounded-full border border-line px-6 py-2.5 text-sm text-espresso transition-colors hover:border-bronze"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                className="rounded-2xl border border-line bg-cream/80 p-6 shadow-[0_30px_60px_-40px_rgba(43,35,26,0.5)] backdrop-blur"
              >
                <div className="space-y-3">
                  <div>
                    <input
                      value={form.name}
                      onChange={(e) => field("name", e.target.value)}
                      onBlur={() => setErrors(validate())}
                      placeholder="Họ và tên"
                      className={inputClass("name")}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      value={form.phone}
                      onChange={(e) => field("phone", e.target.value)}
                      onBlur={() => setErrors(validate())}
                      placeholder="Số điện thoại"
                      inputMode="tel"
                      className={inputClass("phone")}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                  </div>
                  <div>
                    <select
                      value={form.time}
                      onChange={(e) => field("time", e.target.value)}
                      className={`${inputClass("time")} ${form.time ? "" : "text-espresso/40"}`}
                    >
                      <option value="">Thời gian liên hệ mong muốn</option>
                      <option>Trong hôm nay</option>
                      <option>Sáng mai</option>
                      <option>Chiều mai</option>
                      <option>Cuối tuần</option>
                    </select>
                    {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
                  </div>

                  {phase === "error" && (
                    <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-600">
                      Gửi thất bại, vui lòng thử lại.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={phase === "submitting"}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-espresso py-3.5 text-sm text-cream transition-all duration-300 hover:bg-bronze-deep disabled:opacity-70"
                  >
                    {phase === "submitting" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />
                        Đang gửi...
                      </>
                    ) : (
                      "Gửi yêu cầu tư vấn"
                    )}
                  </button>
                </div>
                <p className="mt-3 text-center text-[11px] text-espresso/45">
                  Môi giới HouseNow phản hồi trong vòng 15 phút.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
      <OtpVerificationModal
        open={otpOpen}
        initialPhone={form.phone}
        actionLabel="gửi yêu cầu tư vấn"
        onClose={() => setOtpOpen(false)}
        onVerified={completeSubmit}
      />
    </section>
  );
}
