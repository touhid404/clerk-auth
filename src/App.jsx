import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

const App = () => {
  const { isSignedIn, user } = useUser();

  // useEffect(() => {
  //   if (isSignedIn) {
  //     toast.success(`Welcome back, ${user?.firstName || "User"}! 🎉`, {
  //       style: {
  //         borderRadius: "10px",
  //         background: "#1e293b",
  //         color: "#fff",
  //         border: "1px solid #4f46e5",
  //       },
  //       iconTheme: {
  //         primary: "#22c55e",
  //         secondary: "#fff",
  //       },
  //     });
  //   } else {
  //     toast("You have logged out. 👋", {
  //      style: {
  //         borderRadius: "10px",
  //         background: "#1e293b",
  //         color: "#fff",
  //         border: "1px solid #4f46e5",
  //       },
  //       iconTheme: {
  //         primary: "#22c55e",
  //         secondary: "#fff",
  //       },
  //     });
  //   }
  // }, [isSignedIn]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-white to-emerald-100 p-4">
      {/* <Toaster position="bottom-center" reverseOrder={false} /> */}

      {!isSignedIn ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-5 bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/30 w-full max-w-sm"
        >
          <h1 className="text-3xl font-extrabold text-gray-800">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
              MyApp
            </span>
          </h1>
          <p className="text-gray-500 text-sm">
            Sign in or create an account to continue
          </p>

          <div className="flex gap-4 mt-3">
            <SignInButton mode="modal">
              <button className="px-6 py-2.5 rounded-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="px-6 py-2.5 rounded-lg font-medium bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200">
                Sign Up
              </button>
            </SignUpButton>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-sm border border-white/30"
        >
          <UserButton
           
          />
          <h1 className="text-2xl font-bold text-gray-800 mb-1">
            Welcome, {user.firstName || "User"} 👋
          </h1>
          <p className="text-gray-500 mb-4 text-sm">
            {user.primaryEmailAddress?.emailAddress}
          </p>

          <p className="text-sm text-gray-400 mt-4">
            Manage your profile and preferences easily.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default App;