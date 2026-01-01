"use client";

import dynamic from "next/dynamic";

const Whiteboard = dynamic(
  () => import("./Whiteboard"),
  { ssr: false }
);

export default function ClientOnly() {
  return <Whiteboard />;
}
