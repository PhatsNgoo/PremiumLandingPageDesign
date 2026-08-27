import { useEffect, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"

const PHONE_EVENT = "housenow:phone-verified"
const PHONE_STORAGE_KEY = "housenow:verified-phone"

export function getVerifiedPhone() {
  return window.sessionStorage.getItem(PHONE_STORAGE_KEY) ?? ""
}

export function useVerifiedPhonePrefill(setPhone: (phone: string) => void) {
  useEffect(() => {
    const onVerified = (event: Event) => {
      const phone = (event as CustomEvent<{ phone: string }>).detail?.phone
      if (phone) setPhone(phone)
    }
    window.addEventListener(PHONE_EVENT, onVerified)
    return () => window.removeEventListener(PHONE_EVENT, onVerified)
  }, [setPhone])
}

export function OtpVerificationModal({
  open,
  initialPhone = "",
  actionLabel = "tiếp tục",
  onClose,
  onVerified,
}: {
  open: boolean
  initialPhone?: string
  actionLabel?: string
  onClose: () => void
  onVerified: (phone: string) => void
}) {
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phone, setPhone] = useState(initialPhone)
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    if (!open) return
    setStep("phone")
    setPhone(initialPhone)
    setOtp("")
    setError("")
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open, initialPhone])

  if (!open) return null

  const continueToOtp = () => {
    if (!/^(0|\+84)\d{9}$/.test(phone.trim())) {
      setError("Vui lòng nhập số điện thoại hợp lệ (10 số).")
      return
    }
    setError("")
    setStep("otp")
  }

  const verifyOtp = () => {
    if (otp !== "111111") {
      setError("OTP chưa đúng. Vui lòng nhập 111111 để xem demo.")
      return
    }
    const verifiedPhone = phone.trim()
    window.sessionStorage.setItem(PHONE_STORAGE_KEY, verifiedPhone)
    window.dispatchEvent(
      new CustomEvent(PHONE_EVENT, { detail: { phone: verifiedPhone } }),
    )
    onVerified(verifiedPhone)
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="otp-title"
        className="w-full rounded-t-3xl border border-line bg-cream p-6 shadow-2xl sm:max-w-md sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
              Xác minh bảo mật
            </p>
            <h2
              id="otp-title"
              className="mt-2 font-display text-3xl text-espresso"
            >
              {step === "phone" ? "Nhập số điện thoại" : "Xác nhận OTP"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-xl text-espresso/60 transition-colors hover:border-bronze hover:text-espresso"
          >
            ×
          </button>
        </div>

        {step === "phone" ? (
          <>
            <p className="mt-3 text-sm leading-6 text-espresso/60">
              HouseNow cần xác minh SĐT của bạn trước khi {actionLabel}.
            </p>
            <label
              className="mt-6 block text-xs font-medium text-espresso/65"
              htmlFor="verification-phone"
            >
              Số điện thoại
            </label>
            <input
              id="verification-phone"
              autoFocus
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value)
                setError("")
              }}
              onKeyDown={(event) => event.key === "Enter" && continueToOtp()}
              inputMode="tel"
              autoComplete="tel"
              placeholder="Ví dụ: 0901234567"
              className="mt-2 w-full rounded-xl border border-line bg-cream px-4 py-3.5 text-base text-espresso outline-none transition-colors placeholder:text-espresso/35 focus:border-bronze"
            />
          </>
        ) : (
          <>
            <p className="mt-3 text-sm leading-6 text-espresso/60">
              Mã OTP đã được gửi tới{" "}
              <strong className="text-espresso">{phone}</strong>.
            </p>
            <label
              className="mt-6 block text-xs font-medium text-espresso/65"
              htmlFor="verification-otp"
            >
              Mã OTP gồm 6 số
            </label>
            <input
              id="verification-otp"
              autoFocus
              value={otp}
              onChange={(event) => {
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                setError("")
              }}
              onKeyDown={(event) => event.key === "Enter" && verifyOtp()}
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="••••••"
              className="mt-2 w-full rounded-xl border border-line bg-cream px-4 py-3.5 text-center font-sans text-2xl tracking-[0.45em] text-espresso outline-none transition-colors placeholder:text-espresso/25 focus:border-bronze"
            />
            <p className="mt-3 rounded-xl bg-sand/70 px-4 py-3 text-xs text-espresso/65">
              Demo OTP:{" "}
              <strong className="font-semibold text-espresso">111111</strong>
            </p>
          </>
        )}

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

        <div className="mt-6 flex gap-2">
          {step === "otp" && (
            <button
              type="button"
              onClick={() => {
                setStep("phone")
                setError("")
              }}
              className="min-h-12 rounded-xl border border-line px-5 text-sm text-espresso transition-colors hover:border-bronze"
            >
              Quay lại
            </button>
          )}
          <button
            type="button"
            onClick={step === "phone" ? continueToOtp : verifyOtp}
            className="min-h-12 flex-1 rounded-xl bg-espresso px-5 text-sm font-medium text-cream transition-colors hover:bg-bronze-deep"
          >
            {step === "phone" ? "Gửi mã OTP" : "Xác nhận & tiếp tục"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export function VerifiedCallButton({
  phone,
  className,
  children,
}: {
  phone: string
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <OtpVerificationModal
        open={open}
        actionLabel="kết nối cuộc gọi tư vấn"
        onClose={() => setOpen(false)}
        onVerified={() => {
          setOpen(false)
          window.location.href = `tel:${phone}`
        }}
      />
    </>
  )
}
