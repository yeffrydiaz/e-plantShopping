import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="landing-hero min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-black/35"></div>
      <div className="relative z-10 text-center text-white p-6 md:p-8 max-w-3xl bg-black/50 rounded-2xl backdrop-blur-sm mx-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Welcome to Paradise Nursery</h1>
        <p className="text-lg md:text-xl mb-8 leading-relaxed">
          Where Green Meets Serenity. We offer a wide variety of house plants to bring life, fresh
          air, and beauty into your home. Whether you are looking for aromatic herbs or medicinal
          wonders, we have the perfect plant for you.
        </p>
        <Link
          to="/products"
          className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
