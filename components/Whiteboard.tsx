"use client";

import { Tldraw } from "@tldraw/tldraw";
import "@tldraw/tldraw/tldraw.css";
import PageSidebar from "./PageSidebar";
import RecorderControls from "./RecorderControls";
import { useRef } from "react";

export default function Whiteboard() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="h-screen">
      <Tldraw autoFocus>
        <PageSidebar />
        <RecorderControls containerRef={containerRef} />
      </Tldraw>
    </div>
  );
}
