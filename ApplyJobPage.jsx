import React, { useActionState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ApplyJobPage() {
  const { jobId } = useParams();
  const userId = localStorage.getItem("userId");
  const username = localStorage.getItem("username");

  async function applyJobAction(_, formData) {
    if (!userId || !jobId) {
      return { message: "Invalid user or job ID", success: false };
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicant: userId, job: jobId }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        return { message: "Server did not return JSON", success: false };
      }

      if (res.ok) {
        return { message: data.message || "Applied successfully!", success: true };
      }

      return { message: data.message || "Application failed", success: false };
    } catch (error) {
      return { message: "Network error. Please try again.", success: false };
    }
  }

  const [result, formAction, isPending] = useActionState(applyJobAction, null, {
    withPending: true,
  });

  // 🎉 Full‑screen confetti blast
  const fireConfetti = () => {
    confetti({
      particleCount: 300,
      spread: 160,
      origin: { y: 0.6 },
      scalar: 1.2,
      ticks: 200,
      zIndex: 9999, // ensures it overlays everything
    });
  };

  return (
        
    
    <motion.div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Header */}
      <motion.header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-blue-700">JobPortal</h1>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
            <NavLink to="/jobs" className="hover:text-blue-700">Jobs</NavLink>
            <NavLink to="/companies" className="hover:text-blue-700">Companies</NavLink>
          </nav>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Hello, {username}</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
              {username ? username.charAt(0).toUpperCase() : "?"}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main */}
      <main className="min-h-[calc(100vh-140px)] px-4 flex items-center justify-center">
        <motion.div className="w-full max-w-md rounded-lg border bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Apply for this job</h2>
          <p className="mt-1 text-sm text-gray-500">Your profile will be shared with the recruiter</p>

          <form
            action={formAction}
            className="mt-5 space-y-4"
            onSubmit={fireConfetti} // 🎉 trigger full‑screen blast
          >
            <motion.button
              type="submit"
              disabled={isPending}
              aria-busy={isPending}
              whileTap={{ scale: 0.95 }}
              className={`w-full rounded-lg py-2.5 font-semibold text-white 
                ${isPending ? "bg-gray-400" : "bg-blue-700 hover:bg-blue-800"} 
                focus:outline-none focus:ring-2 focus:ring-blue-500`}
            >
              {isPending ? "Applying..." : "Apply Now"}
            </motion.button>

            <AnimatePresence>
              {result && (
                <motion.p
                  key="result-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`text-center text-sm ${result.success ? "text-green-600" : "text-red-600"}`}
                >
                  {result.message}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
          {/* Back to Jobs button */}
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
        
          <NavLink to="/jobs" className="inline-block px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium">Back to Jobs
          </NavLink>
            
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500">
          © 2026 JobPortal.com | All rights reserved
        </div>
      </footer>
    </motion.div>
    
  );
}
