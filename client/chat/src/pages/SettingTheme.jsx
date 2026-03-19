import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Topbar from "../components/Topbar";

// Full DaisyUI theme list (v5 defaults)
const THEMES = [
  "light","dark","cupcake","bumblebee","emerald","corporate","synthwave","retro",
  "cyberpunk","valentine","halloween","garden","forest","aqua","lofi","pastel",
  "fantasy","wireframe","black","luxury","dracula","cmyk","autumn","business",
  "acid","lemonade","night","coffee","winter","dim","nord","sunset",
];

function ThemeSwatch({ name, active, onClick }) {
  return (
    <motion.button
      onClick={() => onClick(name)}
      className="group text-left w-full"
      title={name}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
    >
      <motion.div
        data-theme={name}
        className={`border rounded-2xl p-2 bg-base-100 ${
          active ? "border-base-content/60 shadow-lg shadow-primary/10" : "border-base-300"
        }`}
        layout
      >
        <div className="grid grid-cols-4 gap-1">
          <div className="h-6 rounded-lg bg-primary" />
          <div className="h-6 rounded-lg bg-secondary" />
          <div className="h-6 rounded-lg bg-accent" />
          <div className="h-6 rounded-lg bg-neutral" />
        </div>
      </motion.div>
      <div className="mt-2 text-xs text-base-content/70 text-center capitalize">
        {name}
      </div>
    </motion.button>
  );
}

export default function SettingsTheme() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-base-200">
      <Topbar active="settings" />

      <div className="mx-auto max-w-6xl px-4 py-6">
        <motion.div
          className="card bg-base-100 border border-base-300 shadow-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="card-body">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-2xl font-bold">Theme</h2>
                <p className="text-base-content/60 -mt-1">
                  Choose a theme for your chat interface
                </p>
              </div>
              <motion.div
                key={theme}
                className="badge badge-neutral font-semibold px-4 py-3 capitalize"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                Active: {theme}
              </motion.div>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {THEMES.map((t) => (
                <ThemeSwatch
                  key={t}
                  name={t}
                  active={t === theme}
                  onClick={setTheme}
                />
              ))}
            </div>

            <h3 className="mt-8 text-xl font-bold">Preview</h3>

            {/* Preview box */}
            <motion.div
              className="mt-3 card bg-base-200 border border-base-300"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <div className="card-body">
                <div className="flex items-center gap-3">
                  <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content w-10 rounded-full">
                      <span className="text-sm">J</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold">John Doe</div>
                    <div className="text-xs text-base-content/60">Online</div>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <motion.div
                    className="max-w-md"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="chat chat-start">
                      <div className="chat-bubble">
                        Hey! How’s it going?
                        <div className="text-xs opacity-60 mt-1">12:00 PM</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="chat chat-end"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 }}
                  >
                    <div className="chat-bubble chat-bubble-neutral">
                      I'm doing great! Just working on some new features.
                      <div className="text-xs opacity-60 mt-1">12:00 PM</div>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className="mt-5 join w-full"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.1 }}
                >
                  <input
                    className="input input-bordered join-item w-full"
                    placeholder="This is a preview"
                    readOnly
                  />
                  <button className="btn btn-neutral join-item" type="button">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 2L11 13" />
                      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </button>
                </motion.div>
              </div>
            </motion.div>
            {/* end preview */}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
