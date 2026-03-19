import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { UserPlus } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

export default function RegisterPage() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { register, isRegistering } = useAuthStore();

const validateForm = ({ fullname, email, password }) => {
  if (!fullname.trim())
    return toast.error("กรุณากรอกชื่อเต็ม");

  if (!email.trim())
    return toast.error("กรุณากรอกอีเมล");

  if (!/\S+@\S+\.\S+/.test(email))
    return toast.error("รูปแบบอีเมลไม่ถูกต้อง");

  if (!password)
    return toast.error("กรุณากรอกรหัสผ่าน");

  if (password.length < 6)
    return toast.error("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");

  if (!/[A-Z]/.test(password))
    return toast.error("รหัสผ่านต้องมีตัวอักษรพิมพ์ใหญ่ (A-Z)");

  if (!/[!@#$%^&*()_\-+=\[\]{};:'",.<>/?\\|`~]/.test(password))
    return toast.error("รหัสผ่านต้องมีอักขระพิเศษอย่างน้อย 1 ตัว");

  return true;
};


  const onSubmit = async (e) => {
    e.preventDefault();

    const payload = { fullname, email, password };
    const ok = validateForm(payload);
    if (!ok) return;

    // ✅ สร้าง FormData
    const formData = new FormData();
    formData.append("fullname", fullname);
    formData.append("email", email);
    formData.append("password", password);

    try {
      await register(formData); // ✅ ส่งเป็น FormData
      toast.success("สมัครสมาชิกสำเร็จ");
      navigate("/chat");
    } catch (err) {
      // ถ้า store คุณ throw error ออกมา
      toast.error(err?.message || "สมัครสมาชิกไม่สำเร็จ");
    }
  };

  const wave = {
    animate: {
      y: [0, -12, 0],
      rotate: [0, 2, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const blockVariants = {
    initial: { opacity: 0, scale: 0.9, rotate: 6 },
    animate: (i) => ({
      opacity: 1,
      scale: [1, 1.1, 1],
      rotate: [6, -5, 3],
      y: [0, -10, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.09,
      },
    }),
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-base-200 via-base-200 to-base-300">
      <motion.div
        className="absolute -left-28 -top-24 w-72 h-72 rounded-full bg-primary/15 blur-3xl"
        variants={wave}
        animate="animate"
      />
      <motion.div
        className="absolute right-[-90px] top-32 w-64 h-64 rounded-full bg-accent/15 blur-3xl"
        variants={wave}
        animate="animate"
        transition={{ duration: 5.3, repeat: Infinity }}
      />

      <div className="navbar bg-base-200/80 backdrop-blur border-b border-base-300 px-4">
        <div className="flex-1 gap-2">
          <div className="w-8 h-8 rounded-lg bg-base-300 grid place-items-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-base-content/70" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
            </svg>
          </div>
          <span className="font-semibold text-lg">SE Chat</span>
        </div>

        <div className="flex-none">
          <button className="btn btn-ghost btn-sm gap-2">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
              <path d="M19.4 15a7.8 7.8 0 0 0 .1-1 7.8 7.8 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.4L4.6 13a7.8 7.8 0 0 0-.1 1 7.8 7.8 0 0 0 .1 1l-2 1.6 2 3.4 2.4-1a7.4 7.4 0 0 0 1.7 1L11 23h4l.4-2.9a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6z" />
            </svg>
            Settings
          </button>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            className="card bg-base-100 border border-base-300 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="card-body">
              <div className="flex flex-col items-center text-center gap-2">
                <motion.div className="w-12 h-12 rounded-2xl bg-base-200 grid place-items-center" variants={wave} animate="animate">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-base-content/70" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                  </svg>
                </motion.div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <UserPlus size={20} />
                  Create Account
                </h1>
                <p className="text-base-content/60">Get started with your free account</p>
              </div>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div className="form-control">
                  <label className="label"><span className="label-text">Full Name</span></label>
                  <input
                    className="input input-bordered w-full"
                    placeholder="John Doe"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    autoComplete="name"
                  />
                </div>

                <div className="form-control">
                  <label className="label"><span className="label-text">Email</span></label>
                  <input
                    className="input input-bordered w-full"
                    placeholder="you@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>

                <div className="form-control">
                  <label className="label"><span className="label-text">Password</span></label>
                  <input
                    className="input input-bordered w-full"
                    placeholder="••••••••"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    minLength={6}
                  />
                </div>

                <button className="btn btn-neutral w-full" type="submit" disabled={isRegistering}>
                  {isRegistering ? "Creating..." : "Create Account"}
                </button>

                <p className="text-center text-sm text-base-content/60">
                  Already have an account?{" "}
                  <Link className="link link-hover font-medium" to="/login">
                    Sign in
                  </Link>
                </p>
              </form>
            </div>
          </motion.div>

          <motion.div
            className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.12 }}
          >
            <div className="card-body">
              <motion.div
                className="grid grid-cols-3 gap-4"
                initial={{ rotate: 1.5 }}
                animate={{ rotate: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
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
                <h2 className="text-2xl font-bold">Join our community</h2>
                <p className="mt-2 text-base-content/60">
                  Connect with friends, share moments, and stay in touch with your loved ones.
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
