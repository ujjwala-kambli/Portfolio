"use client";
import { useState } from "react";

export default function Portrait({ className = "" }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`ph portrait-ph ${className}`}>
        <span>UK</span>
        <small>Ujjwala Kambli</small>
      </div>
    );
  }

  return (
    <img
      src="/images/ujjwala_pro.png"
      alt="Ujjwala Kambli"
      className={`portrait-cutout ${className}`}
      onError={() => setError(true)}
    />
  );
}
