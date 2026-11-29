import { useState } from "react";
import { ArrowLeft, CheckCircle2, KeyRound, Mail, X } from "lucide-react";

const messageFrom = (error) => error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";

export default function ChangePasswordModal({ email, onClose, onSendOtp, onChangePassword, onRelogin }) {
  const [step, setStep] = useState("request");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const sendOtp = async () => {
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await onSendOtp(email);
      if (result?.success === false) throw new Error(result.message || "Unable to send the code.");
      setNotice(result?.message || "A 6-digit code has been sent to your email.");
      setStep("verify");
    } catch (err) { setError(messageFrom(err)); }
    finally { setBusy(false); }
  };

  const submitPassword = async (event) => {
    event.preventDefault();
    setError("");
    if (!/^\d{6}$/.test(otp)) { setError("Enter the 6-digit code from your email."); return; }
    if (newPassword.length < 6) { setError("Your new password must be at least 6 characters."); return; }
    if (newPassword !== confirmPassword) { setError("The passwords do not match."); return; }
    setBusy(true);
    try {
      const result = await onChangePassword({ email, otp, newPassword });
      if (result?.success === false) throw new Error(result.message || "Unable to change the password.");
      setNotice(result?.message || "Password changed successfully.");
      setStep("success");
    } catch (err) { setError(messageFrom(err)); }
    finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="change-password-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><KeyRound size={20} /></div>
            <div><h2 id="change-password-title" className="text-xl font-semibold text-stone-900">{step === "success" ? "Password updated" : "Change password"}</h2><p className="mt-1 text-sm text-stone-500">{step === "request" ? "Verify your email to continue." : step === "verify" ? "Enter the code and choose a new password." : "Your account is ready to use again."}</p></div>
          </div>
          {step !== "success" && <button type="button" aria-label="Close" disabled={busy} onClick={onClose} className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 disabled:opacity-50"><X size={20} /></button>}
        </div>

        {step === "request" && <div>
          <p className="mb-5 rounded-xl bg-stone-50 px-4 py-3 text-sm text-stone-600">We’ll send a 6-digit code to <span className="font-medium text-stone-800">{email}</span>. The code expires in 10 minutes.</p>
          {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button type="button" onClick={sendOtp} disabled={busy} className="btn-green w-full rounded-xl py-3 font-medium text-white disabled:opacity-60">{busy ? "Sending code..." : "Send OTP"}</button>
        </div>}

        {step === "verify" && <form onSubmit={submitPassword} className="space-y-4">
          {notice && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{notice}</p>}
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <label className="block"><span className="mb-1.5 block text-sm font-medium text-stone-700">6-digit verification code</span><span className="relative block"><Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" /><input value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" className="w-full rounded-xl border border-stone-200 py-3 pl-10 pr-3 tracking-[0.25em] outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-800/10" required /></span></label>
          <label className="block"><span className="mb-1.5 block text-sm font-medium text-stone-700">New password</span><input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" minLength={6} placeholder="At least 6 characters" className="w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-800/10" required /></label>
          <label className="block"><span className="mb-1.5 block text-sm font-medium text-stone-700">Confirm new password</span><input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" minLength={6} placeholder="Re-enter new password" className="w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-800/10" required /></label>
          <button type="submit" disabled={busy} className="btn-green w-full rounded-xl py-3 font-medium text-white disabled:opacity-60">{busy ? "Updating password..." : "Submit new password"}</button>
          <div className="flex items-center justify-between text-sm"><button type="button" onClick={() => { setStep("request"); setError(""); setNotice(""); }} className="inline-flex items-center gap-1 text-stone-500 hover:text-stone-800"><ArrowLeft size={15} /> Back</button><button type="button" onClick={sendOtp} disabled={busy} className="font-medium text-emerald-800 hover:underline disabled:opacity-50">Resend code</button></div>
        </form>}

        {step === "success" && <div className="text-center"><CheckCircle2 size={48} className="mx-auto mb-3 text-emerald-700" /><p className="mb-6 text-sm leading-6 text-stone-600">{notice} Sign in again with your new password.</p><button type="button" onClick={onRelogin} className="btn-green w-full rounded-xl py-3 font-medium text-white">Continue to sign in</button></div>}
      </section>
    </div>
  );
}
