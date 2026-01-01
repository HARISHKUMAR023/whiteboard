"use client";

import { useEditor } from "@tldraw/tldraw";
import { useState } from "react";

export default function PageSidebar() {
  const editor = useEditor();
  const [, forceUpdate] = useState(0);

  if (!editor) return null;

  const pages = editor.getPages();
  const currentPageId = editor.getCurrentPageId();

  const createPage = () => {
    editor.createPage({
      name: `Page ${pages.length + 1}`,
    });
    forceUpdate((n) => n + 1);
  };

  const switchPage = (id: string) => {
    editor.setCurrentPage(id);
    forceUpdate((n) => n + 1);
  };

  return (
    <div className="fixed left-2 top-2 w-52 bg-white shadow rounded p-2 z-50">
      <div className="font-bold mb-2">Pages</div>

      {pages.map((page) => (
        <div
          key={page.id}
          className={`p-1 rounded cursor-pointer mb-1 ${
            page.id === currentPageId
              ? "bg-blue-500 text-white"
              : "bg-gray-100"
          }`}
          onClick={() => switchPage(page.id)}
        >
          {page.name}
        </div>
      ))}

      <button
        onClick={createPage}
        className="mt-2 w-full bg-black text-white py-1 rounded"
      >
        + Add Page
      </button>
    </div>
  );
}
