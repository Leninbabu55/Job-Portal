import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/jobs")
      .then(res => res.json())
      .then(setJobs)
      .catch(err => console.error("Failed to fetch jobs:", err));
  }, []);

  function handleLogout() {
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    navigate("/login");
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.header
        className="border-b bg-white"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-blue-700">JobPortal</h1>

          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
            <NavLink to="/companies" className="hover:text-blue-700">Companies</NavLink>
            <NavLink to="/applications" className="hover:text-blue-700">My Applications</NavLink>
            <button onClick={handleLogout} className="hover:text-blue-700">Logout</button>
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
      <motion.main
        className="mx-auto w-full max-w-7xl px-6 py-8 flex-1"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Recommended Jobs</h2>
          <p className="mt-1 text-sm text-gray-500">Jobs based on your profile and preferences</p>
        </div>

        <div className="space-y-4">
          {jobs.length === 0 ? (
            <motion.p
              className="text-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              No Jobs Found
            </motion.p>
          ) : (
            jobs.map((job, index) => (
              <motion.div
                key={job.id}
                className="rounded-lg border bg-white p-5 transition hover:shadow-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-blue-700">{job.title}</h3>
                <p className="mt-1 text-sm text-gray-700">{job.company}</p>
                <p className="text-gray-700 text-xs">
                  {new Date(job.posted_on).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  })}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-600">
                  <span className="rounded bg-gray-100 px-2 py-1">📍 {job.location}</span>
                  <span className="rounded bg-gray-100 px-2 py-1">💰 {job.salary_range}</span>
                  <span className="rounded bg-gray-100 px-2 py-1">🕒 Full Time</span>
                </div>
                <div className="mt-4 flex justify-end">
                  <NavLink
                    to={`/apply/${job.id}`}
                    className="text-sm font-medium text-blue-700 hover:underline"
                  >
                    View Details →
                  </NavLink>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.main>

      {/* Footer */}
      <motion.footer
        className="border-t bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-gray-500">
          © 2026 JobPortal.com | All rights reserved
        </div>
      </motion.footer>
    </motion.div>
  );
}
