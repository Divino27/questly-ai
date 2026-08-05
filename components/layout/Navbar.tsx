"use client";

import { useRouter } from "next/navigation";
import { logout } from "../../services/authService";
import { useAuth } from "../../providers/AuthProvider";

export default function Navbar() {
  const { user, profile } = useAuth();

console.log("User:", user);
console.log("Profile:", profile);
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }
  

  return (
    <div className="flex justify-between items-center bg-white shadow px-6 py-4">

      <h1 className="text-xl font-bold">
        Questly AI
      </h1>

      <div className="flex items-center gap-4">

        <span className="text-gray-600">
          {user?.email}
        </span>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </div>
  );
}