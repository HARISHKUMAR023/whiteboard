"use client";

import { RefObject, useRef, useState } from "react";

type Props = {
  containerRef: RefObject<HTMLDivElement>;
};

export default function RecorderControls({ containerRef }: Props) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);

  const startRecording = async () => {
    if (!containerRef.current) {
      alert("Whiteboard not ready");
      return;
    }

    // 🎥 Record ONLY this tab (whiteboard area)
    const displayStream = await navigator.mediaDevices.getDisplayMedia({
      video: {
        frameRate: 60,
      },
      audio: false,
      preferCurrentTab: true,
    });

    // 🎤 Mic
    const audioStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    const stream = new MediaStream([
      ...displayStream.getVideoTracks(),
      ...audioStream.getAudioTracks(),
    ]);

    const recorder = new MediaRecorder(stream, {
      mimeType: "video/webm; codecs=vp9",
    });

    recorder.ondataavailable = (e) => {
      if (e.data.size) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, {
        type: "video/webm",
      });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "whiteboard-video.webm";
      a.click();

      URL.revokeObjectURL(url);
      chunksRef.current = [];
      setRecording(false);
    };

    recorder.start();
    recorderRef.current = recorder;
    setRecording(true);
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white shadow-lg rounded-xl p-3">
      {!recording ? (
        <button
          onClick={startRecording}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          ⏺ Record Whiteboard
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="bg-gray-800 text-white px-4 py-2 rounded"
        >
          ⏹ Stop
        </button>
      )}
    </div>
  );
}
