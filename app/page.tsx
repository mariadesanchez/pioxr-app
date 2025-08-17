"use client";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (data.secure_url) {
      setImageUrl(data.secure_url);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">Subir imágenes a Cloudinary</h1>

      <form onSubmit={handleUpload} className="flex flex-col gap-4">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          accept="image/*"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Subir
        </button>
      </form>

      {imageUrl && (
        <div className="mt-6">
          <p>Imagen subida:</p>
          <img src={imageUrl} alt="Uploaded" className="mt-2 w-64 rounded-lg" />
        </div>
      )}
    </main>
  );
}
