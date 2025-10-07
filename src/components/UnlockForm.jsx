"use client"

import { useState } from "react";
import client from "../api/client";
import { toast } from "react-hot-toast";

export default function UnlockForm({ videoId, assets }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      const { data: existing, error: fetchError } = await client
        .from("subscriber")
        .select("*")
        .eq("email", email)
        .eq("video_id", videoId)
        .single();

      if (fetchError && fetchError.code !== "PGRST116") throw fetchError;

      if (existing) {
        toast.error("You already unlocked this video!");
        setUnlocked(true);
        setLoading(false);
        return;
      }

      const { error: insertError } = await client
        .from("subscriber")
        .insert([{ name, email, video_id: videoId }]);

      if (insertError) throw insertError;

      toast.success("Resources unlocked successfully!");
      setUnlocked(true);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  if (unlocked) {
    return (
      <div className="mt-6 p-6 bg-white rounded-2xl shadow-lg text-gray-800 w-full">
        <h2 className="text-xl font-semibold mb-4">Download Resources</h2>
        {assets?.map((a, idx) => (
          <a
            key={idx}
            href={a}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-blue-600 underline mb-2 hover:text-blue-800 transition"
          >
            Resource {idx + 1}
          </a>
        ))}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 p-6 bg-white rounded-2xl shadow-lg w-full max-w-4xl mx-auto space-y-4"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Unlock Resources
      </h3>
      <p className="text-gray-500 text-sm mb-4">
        Enter your details below to access exclusive resources.
      </p>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r cursor-pointer from-blue-600 to-blue-500 text-white py-4 rounded-lg font-semibold hover:from-blue-500 hover:to-blue-400 transition"
      >
        {loading ? "Please wait..." : "Unlock Resources"}
      </button>
    </form>
  );
}
