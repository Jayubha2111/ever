"use client";
import { useState } from "react";
import Image from "next/image";
import Avatar from "../../../public/Images/avtar.jpg";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "Neha",
    lastName: "Sharma",
    email: "neha@example.com",
    phone: "9876543210",
    gender: "Female",
  });

  const handleEditToggle = () => setIsEditing(!isEditing);

  return (
    <main className="min-h-screen w-full bg-[#E9FFF7] pt-40 px-4 py-10 mt-28">
      <div className="max-w-6xl mx-auto relative">
        {!isEditing ? (
          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <div className="flex flex-col items-center">
              <Image
                src={Avatar}
                alt="User Avatar"
                width={120}
                height={120}
                className="rounded-full mb-4"
              />
              <h2 className="text-2xl font-semibold">
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="text-gray-500">{profile.email}</p>
              <p className="text-gray-500">{profile.phone}</p>
              <button
                onClick={handleEditToggle}
                className="mt-6 bg-[#289976] hover:bg-[#208563] text-white px-6 py-2 rounded-lg transition"
              >
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Edit Profile
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                value={profile.firstName}
                onChange={(e) =>
                  setProfile({ ...profile, firstName: e.target.value })
                }
                className="w-full p-3 border rounded-lg outline-none"
              />
              <input
                type="text"
                value={profile.lastName}
                onChange={(e) =>
                  setProfile({ ...profile, lastName: e.target.value })
                }
                className="w-full p-3 border rounded-lg outline-none"
              />
              <input
                type="email"
                value={profile.email}
                className="w-full p-3 border rounded-lg outline-none"
                readOnly
              />
              <input
                type="tel"
                value={profile.phone}
                className="w-full p-3 border rounded-lg outline-none"
              />
              <button
                type="button"
                onClick={handleEditToggle}
                className="w-full col-span-2 bg-[#289976] hover:bg-[#208563] text-white font-semibold py-3 rounded-lg"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
