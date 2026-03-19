import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn } from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLogging } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateForm = ({ email, password }) => {
    if (!email.trim()) return toast.error("กรุณากรอกอีเมล");
    if (!/\S+@\S+\.\S+/.test(email)) return toast.error("รูปแบบอีเมลไม่ถูกต้อง");
    if (!password) return toast.error("กรุณากรอกรหัสผ่าน");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ok = validateForm({ email, password });
    if (!ok) return;

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    try {
      await login(formData);
      toast.success("เข้าสู่ระบบสำเร็จ");
      navigate("/");
    } catch (err) {
      toast.error(err?.message || "เข้าสู่ระบบไม่สำเร็จ");
    }
  };

  const wave = {
    animate: {
      y: [0, -10, 0],
      rotate: [0, -1.5, 0],
      transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const blockVariants = {
    initial: { opacity: 0, scale: 0.9, rotate: -6 },
    animate: (i) => ({
      opacity: 1,
      scale: [1, 1.12, 1],
      rotate: [-6, 4, -2],
      y: [0, -10, 0],
      transition: {
        duration: 4.8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.08,
      },
    }),
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-base-200 via-base-200 to-base-300">
      <motion.div
        className="absolute -right-24 -top-24 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
        variants={wave}
        animate="animate"
      />
      <motion.div
        className="absolute -left-24 top-20 w-56 h-56 rounded-full bg-secondary/20 blur-3xl"
        variants={wave}
        animate="animate"
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Top bar */}
      <div className="navbar bg-base-200/80 backdrop-blur border-b border-base-300 px-4">
        <div className="flex-1 gap-2">
          <div className="w-8 h-8 rounded-lg bg-base-300 grid place-items-center">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-base-content/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
            </svg>
          </div>
          <span className="font-semibold text-lg">SE Chat</span>
        </div>

        <div className="flex-none">
          <button className="btn btn-ghost btn-sm gap-2" type="button">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
              <path d="M19.4 15a7.8 7.8 0 0 0 .1-1 7.8 7.8 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.4L4.6 13a7.8 7.8 0 0 0-.1 1 7.8 7.8 0 0 0 .1 1l-2 1.6 2 3.4 2.4-1a7.4 7.4 0 0 0 1.7 1L11 23h4l.4-2.9a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6z" />
            </svg>
            Settings
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: form */}
          <motion.div
            className="card bg-base-100 border border-base-300 shadow-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="card-body">
              <div className="flex flex-col items-center text-center gap-2">
                <motion.div
                  className="w-12 h-12 rounded-2xl bg-base-200 grid place-items-center"
                  variants={wave}
                  animate="animate"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-base-content/70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                  </svg>
                </motion.div>

                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <LogIn size={20} />
                  Welcome Back
                </h1>
                <p className="text-base-content/60">Sign in to your account</p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    className="input input-bordered w-full"
                    placeholder="you@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Password</span>
                  </label>

                  <div className="join w-full">
                    <input
                      className="input input-bordered join-item w-full"
                      placeholder="••••••••"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline join-item"
                      title="Show/Hide (ทำเองภายหลัง)"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <button
                  className="btn btn-neutral w-full"
                  type="submit"
                  disabled={isLogging}
                >
                  {isLogging ? "Signing in..." : "Sign in"}
                </button>

                <p className="text-center text-sm text-base-content/60">
                  Don&apos;t have an account?{" "}
                  <Link className="link link-hover font-medium" to="/register">
                    Create account
                  </Link>
                </p>
              </form>
            </div>
          </motion.div>

          {/* Right panel */}
          <motion.div
            className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          >
            <div className="card-body">
              <motion.div
                className="grid grid-cols-3 gap-4"
                initial={{ rotate: -2 }}
                animate={{ rotate: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={blockVariants}
                    initial="initial"
                    animate="animate"
                    className="skeleton rounded-2xl aspect-square"
                  />
                ))}
              </motion.div>

              <div className="mt-8 text-center">
                <h2 className="text-2xl font-bold">Welcome back!</h2>
                <p className="mt-2 text-base-content/60">
                  Sign in to continue your conversations and catch up with your messages.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <p className="mt-6 text-center text-xs text-base-content/40">
          * มือถือจะเรียงเป็นคอลัมน์เดียวอัตโนมัติ
        </p>
      </div>
    </div>
  );
}
