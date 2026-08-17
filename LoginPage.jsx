import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [message, setMessage] = React.useState("");
  const [isPending, setIsPending] = React.useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.target);
    const json = Object.fromEntries(formData);

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("userId", data.user_id);
        localStorage.setItem("username", data.username);
        setMessage("Login Successfully");
      } else {
        setMessage(data.message || "Login Failed");
      }
    } catch (err) {
      setMessage("Network error. Please try again.");
    }

    setIsPending(false);
  }

  // Redirect after successful login
  React.useEffect(() => {
    if (message === "Login Successfully") {
      navigate("/jobs");
    }
  }, [message, navigate]);

  return (
    <motion.div
      className="bg-gray-50 text-gray-800 min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.header
        className="bg-white border-b"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-700">JobPortal</div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
            <NavLink to="/companies" className="hover:text-blue-700">Companies</NavLink>
            <NavLink to="/services" className="hover:text-blue-700">Services</NavLink>
            <NavLink to="/register" className="hover:text-blue-700">Register</NavLink>
          </nav>
        </div>
      </motion.header>

      {/* Main */}
      <motion.main
        className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 grow"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Left side info */}
        <motion.section
          className="hidden md:block"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold leading-snug">Find your dream job now</h1>
          <p className="mt-4 text-gray-600 max-w-md">
            Register with JobPortal and get matched with the right opportunities.
            Build your profile and apply to jobs in top companies.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-gray-700">
            <li>✔ Trusted by thousands of recruiters</li>
            <li>✔ Personalized job recommendations</li>
            <li>✔ Easy apply & profile visibility</li>
          </ul>
        </motion.section>

        {/* Login form */}
        <motion.section
          className="bg-white border rounded-lg p-8 max-w-md w-full mx-auto"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-2xl font-bold text-blue-700 text-center">JobPortal</h1>
          <p className="text-sm text-gray-500 text-center mt-1">Login to your account</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input
                type="text"
                name="username"
                placeholder="Enter your Username"
                required
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none"
              />
            </div>

            <div className="text-right">
              <a href="#" className="text-sm text-blue-700 hover:underline">Forgot Password?</a>
            </div>

            <motion.button
              disabled={isPending}
              type="submit"
              whileTap={{ scale: 0.95 }}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 rounded transition"
            >
              {isPending ? "Logging in..." : "Login"}
            </motion.button>

            <motion.p
              className="text-center text-sm text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {message}
            </motion.p>

            <p className="text-sm text-center text-gray-600">
              New to JobPortal?{" "}
              <NavLink to="/register" className="text-blue-700 font-medium hover:underline">
                Register here
              </NavLink>
            </p>
          </form>
        </motion.section>
      </motion.main>

      {/* Footer */}
      <motion.footer
        className="border-t bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-gray-500 text-center">
          © 2026 JobPortal.com | All rights reserved
        </div>
      </motion.footer>
    </motion.div>
  );
}
