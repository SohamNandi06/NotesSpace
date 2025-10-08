"use client";

import { motion } from "framer-motion";
import { signIn } from "next-auth/react";
import { Github, Chrome } from "lucide-react";

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-2xl flex flex-col items-center text-center max-w-md w-full mx-4"
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold mb-3 tracking-tight"
        >
          Welcome to <span className="text-yellow-300">NoteSpace</span>
        </motion.h1>

        <p className="text-white/80 mb-8">
          Sign in to save, sync, and manage your personal notes anywhere ✨
        </p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col gap-4 w-full"
        >
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="flex items-center justify-center gap-3 bg-white text-gray-800 py-3 rounded-xl font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:scale-105"
          >
            <Chrome className="w-5 h-5" />
            Continue with Google
          </button>

          <button
            onClick={() => signIn("github")}
            className="flex items-center justify-center gap-3 bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg hover:scale-105"
          >
            <Github className="w-5 h-5" />
            Continue with GitHub
          </button>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-xs text-white/60"
        >
          © {new Date().getFullYear()} NoteSpace — Your thoughts, organized.
        </motion.footer>
      </motion.div>
    </main>
  );
}
