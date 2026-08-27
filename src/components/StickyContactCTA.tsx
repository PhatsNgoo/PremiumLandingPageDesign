import { useEffect, useState } from "react";
import { OtpVerificationModal, VerifiedCallButton } from "./OtpVerificationModal";

export function StickyContactCTA({
  formId,
  phone = "0901234567",
}: {
  formId: string;
  phone?: string;
}) {
  const [show, setShow] = useState(false);
  const [leadVerificationOpen, setLeadVerificationOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toForm = () =>
    document.getElementById(formId)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 transition-all duration-500 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto mb-4 flex max-w-md items-center gap-2 rounded-full border border-line bg-cream/90 p-2 shadow-[0_20px_50px_-20px_rgba(43,35,26,0.6)] backdrop-blur-xl">
        <VerifiedCallButton
          phone={phone}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-cream py-3 text-sm text-espresso transition-colors hover:border-bronze"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Gọi tư vấn
        </VerifiedCallButton>
        <button
          onClick={() => setLeadVerificationOpen(true)}
          className="flex flex-[1.3] items-center justify-center rounded-full bg-espresso py-3 text-sm text-cream transition-colors hover:bg-bronze-deep"
        >
          Để lại thông tin
        </button>
      </div>
      <OtpVerificationModal
        open={leadVerificationOpen}
        actionLabel="để lại thông tin"
        onClose={() => setLeadVerificationOpen(false)}
        onVerified={() => {
          setLeadVerificationOpen(false);
          window.setTimeout(toForm, 50);
        }}
      />
    </div>
  );
}
