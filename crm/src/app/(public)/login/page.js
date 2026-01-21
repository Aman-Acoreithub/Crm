"use client"

import { useEffect, useState } from "react"
import { useSocket } from "@/hooks/useSocket";
import { socketLogin } from "@/lib/socketAuth.api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { setCookie } from "@/lib/cookie.helper";
import { AuthAPI } from "@/lib/api/api";

export default function LoginPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [slide, setSlide] = useState(0)
  const [year, setYear] = useState("")
  const [emailFocused, setEmailFocused] = useState(false)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { socket, connected } = useSocket();
  const [passwordFocused, setPasswordFocused] = useState(false)

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await AuthAPI.login({ email, password });
      console.log("✅ Login success:", res);

      if (res.success) {
        
        toast.success("Login successful!");

        // Redirect to dashboard
        router.push("/dashboard");
        return;
      } else {
        toast.error("Login failed: Invalid credentials");
        throw new Error("Invalid credentials");
      }

    } catch (err) {
      setError(err.message || "Login failed");
      setLoading(false);
      console.log(err);

      toast.error(`Login failed: ${err.message || err}`);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setYear(new Date().getFullYear().toString())
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % 3)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const banners = [
    {
      title: (
        <>
          Close More
          <br />
          Deals Faster
        </>
      ),
      desc: "Track leads, manage pipelines, and convert prospects into customers with precision.",
    },
    {
      title: (
        <>
          Smart Sales
          <br />
          Automation
        </>
      ),
      desc: "Automate follow-ups, reminders, and workflows so your team never misses a deal.",
    },
    {
      title: (
        <>
          Real-Time CRM
          <br />
          Insights
        </>
      ),
      desc: "Visual dashboards, forecasts, and analytics to drive data-backed sales decisions.",
    },
  ]

  return (
    <div
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 transition-opacity duration-700 ${mounted ? "opacity-100" : "opacity-0"}`}
    >
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "8s" }}
      />
      <div
        className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-violet-500/30 via-fuchsia-500/20 to-transparent rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "10s", animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "12s", animationDelay: "4s" }}
      />

      {/* Glass Container */}
      <div
        className={`relative z-10 max-w-7xl w-full mx-6 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.3)] transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className="flex flex-col lg:flex-row min-h-[600px] bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-2xl border border-white/10">
          <div className="hidden lg:flex w-1/2 flex-col justify-between p-12 text-white relative overflow-hidden">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/5 to-transparent" />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {/* Logo */}
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/50">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">
                    Sales<span className="text-indigo-400">CRM</span>
                  </h1>
                  <p className="text-white/50 text-xs font-medium tracking-wide">REVENUE GROWTH PLATFORM</p>
                </div>
              </div>
            </div>

            {/* Sliding Banner */}
            <div className="relative h-[280px] flex items-center justify-center overflow-hidden">
              {banners.map((item, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-1000 ease-out ${slide === index
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95 pointer-events-none"
                    }`}
                >
                  <h2 className="text-5xl font-extrabold leading-tight tracking-tight text-balance bg-gradient-to-br from-white via-white to-white/80 bg-clip-text text-transparent">
                    {item.title}
                  </h2>
                  <p className="mt-6 text-white/60 max-w-lg text-lg leading-relaxed font-light">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center relative z-10">
              <div className="flex items-center gap-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2.5 shadow-xl">
                {banners.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlide(i)}
                    className={`relative h-2 rounded-full transition-all duration-500 ${slide === i
                      ? "w-12 bg-gradient-to-r from-indigo-400 to-purple-500 shadow-[0_0_16px_rgba(139,92,246,0.8)]"
                      : "w-2 bg-white/25 hover:bg-white/40"
                      }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Footer */}
            <p className="text-sm text-white/30 relative z-10 font-light">© {year} SalesCRM. All rights reserved.</p>
          </div>

          <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12 lg:px-12">
            <div className="w-full max-w-md">
              {/* Card */}
              <div className="rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl px-10 py-12">
                {/* Header */}
                <div className="mb-10">
                  <h2 className="text-4xl font-bold text-white tracking-tight text-balance">Welcome back</h2>
                  <p className="mt-3 text-white/50 text-sm font-light leading-relaxed">
                    Sign in to access your Sales CRM dashboard and track your revenue growth
                  </p>
                </div>
                {/* Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleLogin()
                  }}
                  className="space-y-6"
                >
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block mb-2.5 text-sm font-semibold text-white/80 tracking-wide">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      className={`w-full h-12 rounded-xl bg-white/5 border px-4 text-white placeholder-white/30 font-light focus:outline-none transition-all duration-300 ${emailFocused
                        ? "border-indigo-400/80 shadow-[0_0_0_4px_rgba(99,102,241,0.15),0_0_20px_rgba(99,102,241,0.3)] bg-white/10"
                        : "border-white/20 hover:border-white/30 hover:bg-white/8"
                        }`}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="block mb-2.5 text-sm font-semibold text-white/80 tracking-wide"
                    >
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      placeholder="••••••••••"
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setPasswordFocused(true)}
                      onBlur={() => setPasswordFocused(false)}
                      className={`w-full h-12 rounded-xl bg-white/5 border px-4 text-white placeholder-white/30 font-light focus:outline-none transition-all duration-300 ${passwordFocused
                        ? "border-indigo-400/80 shadow-[0_0_0_4px_rgba(99,102,241,0.15),0_0_20px_rgba(99,102,241,0.3)] bg-white/10"
                        : "border-white/20 hover:border-white/30 hover:bg-white/8"
                        }`}
                      required
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between text-sm pt-1">
                    <label className="flex items-center gap-2.5 text-white/50 hover:text-white/70 cursor-pointer transition-colors group">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-white/30 bg-white/5 text-indigo-500 focus:ring-2 focus:ring-indigo-400/50 focus:ring-offset-0 cursor-pointer transition-all"
                      />
                      <span className="font-medium">Remember me</span>
                    </label>
                    <a
                      href="/forgot-password"
                      className="text-white/50 hover:text-indigo-400 transition-colors font-semibold relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-indigo-400 hover:after:w-full after:transition-all"
                    >
                      Forgot password?
                    </a>
                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`mt-4 w-full h-13 rounded-xl font-bold text-base transition-all duration-300 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-xl shadow-indigo-600/30 ${loading ? "" : "hover:scale-[1.02]"
                      }`}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-3">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Signing in...
                      </span>
                    ) : (
                      "Sign in"
                    )}
                  </button>

                  {/* Footer */}
                  <p className="mt-4 text-center text-sm text-white/40 font-light">
                    New to SalesCRM?{" "}
                    <a
                      href="#"
                      className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-indigo-300 hover:after:w-full after:transition-all"
                    >
                      Request access
                    </a>
                  </p>
                </form>{" "}
                {/* Form closing tag added */}
              </div>

              {/* Mobile Logo */}
              <div className="lg:hidden mt-8 text-center">
                <p className="text-white/40 text-sm font-light">© {year} SalesCRM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
