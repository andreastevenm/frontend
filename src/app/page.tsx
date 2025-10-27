"use client";

import { useState } from "react";
import axios from "axios";

export default function HomePage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<{ label: string; score: number } | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:8000/predict", {
        text,
      });
      setResult(response.data);
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menganalisis teks");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 text-black">
      <h1 className="text-2xl font-bold mb-4">Analisis Sentimen NLP</h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-4 rounded-2xl shadow"
      >
        <textarea
          className="w-full border p-2 rounded-md"
          placeholder="Ketik pernyataan di sini..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          required
        />
        <button
          type="submit"
          className="mt-3 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? "Memproses..." : "Analisis Sentimen"}
        </button>
      </form>

      {result && (
        <div className="mt-6 text-center">
          <p className="text-lg">
            Label: <b>{result.label}</b>
          </p>
          <p className="text-lg">
            Skor: <b>{result.score}</b>
          </p>

          {result.label === "negatif" && result.score > 0.6 && (
            <div className="mt-4 p-3 bg-red-100 text-red-600 rounded-lg">
              ⚠️ Sentimen negatif tinggi. Pertimbangkan tindak lanjut positif.
            </div>
          )}
        </div>
      )}
    </main>
  );
}
