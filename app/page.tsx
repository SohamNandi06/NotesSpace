"use client";

import { motion } from "framer-motion";
import { signIn } from "next-auth/react";
import { FaGoogle } from "react-icons/fa";
import { CardSpotlight } from "../components/ui/card-spotlight";

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100">
      <CardSpotlight
        className="bg-white/5 backdrop-blur-xl p-10 rounded-2xl shadow-2xl flex flex-col items-center text-center max-w-md w-full mx-4 border border-white/10"
      >
        <motion.h1
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl font-bold mb-4 tracking-tight"
        >
          Welcome to{" "}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
            NoteSpace
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-400 mb-10 leading-relaxed"
        >
          Securely store your ideas, access them anywhere, and stay productive —
          all in one simple, elegant space.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col gap-4 w-full"
        >
          <button
            onClick={() => signIn("google")}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 py-3 rounded-xl font-medium text-white transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-[1px]"
          >
            <FaGoogle className="w-5 h-5" />
            Continue with Google
          </button>

          
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 text-sm text-gray-500"
        >
          © {new Date().getFullYear()}{" "}
          <span className="text-gray-300 font-medium">NoteSpace</span> — Where
          your thoughts find structure.
        </motion.footer>
      </CardSpotlight>
    </main>
  );
}
