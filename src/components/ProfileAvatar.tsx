"use client";

import { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/lib/constants";

export function ProfileAvatar() {
  const [imgError, setImgError] = useState(false);

  const initials = PROFILE.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <div
      aria-label={`${PROFILE.name} profile avatar`}
      role="img"
      className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100 font-serif text-xl font-bold text-emerald-800"
    >
      {!imgError ? (
        <Image
          src={PROFILE.avatar}
          alt={PROFILE.name}
          fill
          sizes="64px"
          className="scale-110 object-cover object-top"
          onError={() => setImgError(true)}
          priority
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}