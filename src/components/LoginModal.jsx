import React, { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Mountain, Phone, UserRound } from "lucide-react";
import logo from "../assets/logo.svg";
import loginImage from "../assets/img1.jpg";

const getErrorMessage = (error) => error?.response?.data?.message || error?.message || "Unable to connect. Please try again.";

const LoginModal = ({ open, onLogin, onSignup, onSuccess, accessDenied }) => {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    const normalizedEmail = email.trim();
    if (mode === "signup" && !name.trim()) { setError("Please enter your full name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) { setError("Please enter a valid email address."); return; }
    if (!password) { setError("Please enter your password."); return; }
    setLoading(true);
    try {
      if (mode === "signup") await onSignup?.({ name: name.trim(), email: normalizedEmail, password, phoneNumber });
      else await onLogin?.({ email: normalizedEmail, password });
      onSuccess?.();
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  };

  const fieldClass = "w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-800/10";
  const labelClass = "mb-2 block text-sm font-medium text-stone-700";

  return (
    <main className="min-h-screen bg-[#f7f7f3] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(480px,0.95fr)]">
      <section className="relative hidden min-h-screen overflow-hidden bg-emerald-950 lg:block">
        <img src={loginImage} alt="Green hills of Munnar" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071c14] via-[#071c14]/70 to-[#071c14]/20" />
        <div className="absolute left-12 top-10 rounded-2xl bg-white/95 px-5 py-3 shadow-lg backdrop-blur-sm">
          <img src={logo} alt="Explore Munnar" className="h-12 w-auto object-contain" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-12 xl:p-16">
          <div className="mb-5 flex items-center gap-2 text-sm font-medium tracking-wide text-emerald-100"><Mountain size={18} /> YOUR MUNNAR, AT A GLANCE</div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white xl:text-5xl">A better way to manage every journey.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/75">Sign in to Explore Munnar and keep bookings, stays and local experiences moving smoothly.</p>
          <div className="mt-10 flex items-center gap-3 text-sm text-white/70"><span className="h-px w-10 bg-emerald-300" /> Explore Munnar · Admin portal</div>
        </div>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-14 xl:px-20">
        <header className="flex items-center justify-between lg:justify-end">
          <img src={logo} alt="Explore Munnar" className="h-11 w-auto object-contain lg:hidden" />
        </header>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-8">
            {/* <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">Welcome {mode === "login" ? "back" : "aboard"}</p> */}
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">{mode === "login" ? "Sign in to your account" : "Create your account"}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-500">{mode === "login" ? "Enter your details to continue to your dashboard." : "Add your details to get started with Explore Munnar."}</p>
          </div>

          {accessDenied && <p className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">This account does not have admin access.</p>}
          <form onSubmit={handleSubmit} className={mode === "signup" ? "grid grid-cols-1 gap-5 sm:grid-cols-2" : "space-y-5"}>
            {mode === "signup" && <label className="block"><span className={labelClass}>Full name</span><span className="relative block"><UserRound size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" /><input value={name} onChange={(e) => setName(e.target.value)} className={`${fieldClass} pl-11`} placeholder="Your name" autoComplete="name" required /></span></label>}
            <label className="block"><span className={labelClass}>Email address</span><span className="relative block"><Mail size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${fieldClass} pl-11`} placeholder="you@example.com" autoComplete="email" required /></span></label>
            <label className="block"><span className={labelClass}>Password</span><span className="relative block"><LockKeyhole size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" /><input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} className={`${fieldClass} pl-11 pr-12`} placeholder="Enter your password" autoComplete={mode === "login" ? "current-password" : "new-password"} required /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-stone-400 transition hover:text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"><span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>{showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}</button></span></label>
            {mode === "signup" && <label className="block"><span className={labelClass}>Phone number <span className="font-normal text-stone-400">(optional)</span></span><span className="relative block"><Phone size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" /><input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className={`${fieldClass} pl-11`} placeholder="+91 98765 43210" autoComplete="tel" /></span></label>}
            {error && <p role="alert" className={`rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 ${mode === "signup" ? "sm:col-span-2" : ""}`}>{error}</p>}
            <button type="submit" disabled={loading} className={`btn-green group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/15 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60 ${mode === "signup" ? "sm:col-span-2" : ""}`}>{loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}<ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" /></button>
          </form>

          {mode === "signup" && <div className="mt-7 text-center text-sm text-stone-500">Already have an account? <button type="button" disabled={loading} onClick={() => { setError(""); setMode("login"); }} className="font-semibold text-emerald-800 hover:text-emerald-950 hover:underline">Sign in</button></div>}
        </div>

      </section>
    </main>
  );
};

export default LoginModal;
