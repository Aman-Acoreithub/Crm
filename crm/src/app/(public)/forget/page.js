"use client"

import { useEffect, useState } from "react"

export default function ForgotPasswordPage() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [emailFocused, setEmailFocused] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  useEffect(() => {
    setMounted(true)
  }, [])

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

      <div
        className={`relative z-10 max-w-md w-full mx-6 transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className="rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.3)]">
          <div className="bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-2xl border border-white/10">
            <div className="p-10">
              {/* Logo */}
              <div className="flex justify-center mb-8">
                <div className="flex items-center gap-3">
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
                  <h1 className="text-2xl font-bold tracking-tight text-white">
                    Sales<span className="text-indigo-400">CRM</span>
                  </h1>
                </div>
              </div>

              {!submitted ? (
                <>
                  {/* Header */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white tracking-tight text-balance mb-3">Forgot Password?</h2>
                    <p className="text-white/50 text-sm font-light leading-relaxed">
                      No worries! Enter your email address and we'll send you instructions to reset your password.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block mb-2.5 text-sm font-semibold text-white/80 tracking-wide">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        onFocus={() => setEmailFocused(true)}
                        onBlur={() => setEmailFocused(false)}
                        className={`w-full h-12 rounded-xl bg-white/5 border px-4 text-white placeholder-white/30 font-light focus:outline-none transition-all duration-300 ${
                          emailFocused
                            ? "border-indigo-400/80 shadow-[0_0_0_4px_rgba(99,102,241,0.15),0_0_20px_rgba(99,102,241,0.3)] bg-white/10"
                            : "border-white/20 hover:border-white/30 hover:bg-white/8"
                        }`}
                        required
                      />
                    </div>

                    {/* Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full h-12 rounded-xl font-bold text-base transition-all duration-300 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-xl shadow-indigo-600/30 ${
                        loading ? "" : "hover:scale-[1.02]"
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
                          Sending...
                        </span>
                      ) : (
                        "Send Reset Link"
                      )}
                    </button>

                    {/* Back to Login */}
                    <div className="text-center pt-2">
                      <a
                        href="/"
                        className="text-white/50 hover:text-indigo-400 transition-colors text-sm font-semibold inline-flex items-center gap-2 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-indigo-400 hover:after:w-full after:transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 19l-7-7m0 0l7-7m-7 7h18"
                          />
                        </svg>
                        Back to Login
                      </a>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <div className="text-center py-6">
                    <div className="mb-6 flex justify-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/50">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>

                    <h2 className="text-3xl font-bold text-white tracking-tight mb-3">Check Your Email</h2>
                    <p className="text-white/50 text-sm font-light leading-relaxed mb-8">
                      We've sent password reset instructions to your email address. Please check your inbox and follow
                      the link to reset your password.
                    </p>

                    <a
                      href="/"
                      className="inline-flex items-center justify-center gap-2 w-full h-12 rounded-xl font-bold text-base bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] transition-all duration-300 text-white shadow-xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 19l-7-7m0 0l7-7m-7 7h18"
                        />
                      </svg>
                      Back to Login
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-white/30 text-sm font-light mt-6">
          Need help?{" "}
          <a href="#" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
            Contact Support
          </a>
        </p>
      </div>
    </div>
  )
}
