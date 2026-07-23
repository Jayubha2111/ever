"use client";
import Link from "next/link";

export default function VerificationPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#E9FFF7] px-4 mt-28">
      <div className="w-full max-w-5xl flex flex-col justify-between bg-white rounded-2xl shadow-md p-6 md:p-10 text-center">
        <h1 className="text-2xl lg:text-5xl font-semibold text-[#121212] mb-14">
          Verification Successful!
        </h1>
        <p className="text-gray-600 mb-8">
          Your account has been successfully verified. You can now sign in to
          your account.
        </p>
        <Link
          href="/signin"
          className="bg-[#289976] text-white px-6 py-3 rounded-lg hover:bg-[#208563]"
        >
          Go to Sign In
        </Link>
      </div>
    </main>
  );
}
