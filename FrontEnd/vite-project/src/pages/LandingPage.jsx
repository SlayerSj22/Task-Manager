import { Link, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Landing() {
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);

  // ✅ Redirect immediately if logged in
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-16 gap-10">
      {/* Left Section */}
      <div className="max-w-lg text-center md:text-left">
        <h1 className="text-5xl font-extrabold mb-4 leading-tight">
          Organize Your <span className="text-green-500">Tasks</span> Smarter
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Stay productive and manage your daily goals efficiently with{" "}
          <strong>TaskManager</strong>. Track, prioritize, and achieve more
          every day.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link
            to="/signup"
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg text-white font-semibold shadow-md transition-transform transform hover:scale-105"
          >
            🚀 Get Started
          </Link>
          <Link
            to="/login"
            className="border border-green-500 text-green-500 hover:bg-green-50 px-6 py-3 rounded-lg font-semibold transition-transform transform hover:scale-105"
          >
            Already have an account?
          </Link>
        </div>
      </div>

      {/* Right Section - Image */}
      <div className="flex justify-center md:justify-end">
        <img
          src="https://undraw.co/api/illustrations/0d0c6b6a-ef68-49ab-b170-27ac3a7c1e72"
          alt="Task Management Illustration"
          className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
        />
      </div>
    </section>
  );
}
