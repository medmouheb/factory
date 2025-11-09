"use client";

import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";

export default function BarcodeScannerPage() {
  const [mode, setMode] = useState<"camera" | "upload" | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const codeReader = new BrowserMultiFormatReader();

  useEffect(() => {
    if (mode === "camera" && videoRef.current) {
      codeReader.decodeFromVideoDevice(undefined, videoRef.current, (res, err) => {
        if (res) setResult(res.getText());
        if (err && !(err instanceof DOMException)) setError(err.message);
      });
    }

    // return () => {
    //   codeReader.reset();
    // };
  }, [mode]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    try {
      const result = await codeReader.decodeFromImageUrl(imageUrl);
      setResult(result.getText());
    } catch (err: any) {
      setError("Impossible de lire le code-barres dans cette image.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Scanner un code-barres</h1>

      {!mode && (
        <div className="space-y-3">
          <button
            onClick={() => setMode("camera")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            🎥 Utiliser la caméra
          </button>
          <button
            onClick={() => setMode("upload")}
            className="px-4 py-2 bg-gray-700 text-white rounded-lg"
          >
            🖼️ Importer une image
          </button>
        </div>
      )}

      {mode === "camera" && (
        <>
          <video ref={videoRef} className="w-80 h-60 border rounded-md" />
          <button
            onClick={() => setMode(null)}
            className="mt-3 px-3 py-1 bg-gray-400 text-white rounded-md"
          >
            ⬅️ Retour
          </button>
        </>
      )}

      {mode === "upload" && (
        <>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="mt-3"
          />
          <button
            onClick={() => setMode(null)}
            className="mt-3 px-3 py-1 bg-gray-400 text-white rounded-md"
          >
            ⬅️ Retour
          </button>
        </>
      )}

      {result && (
        <p className="text-green-600 font-medium">Code détecté : {result}</p>
      )}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
