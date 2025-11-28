"use client";

import { useState } from "react";

export default function TestUploadPage() {
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    try {
      // lazy-import the Supabase client so a broken import doesn't crash the page
      const mod = await import("@/lib/supabaseClient");
      const { supabase } = mod;

      const filePath = `test/${Date.now()}-${file.name}`;

      const { data, error } = await supabase.storage
        .from("images") // your bucket name
        .upload(filePath, file);

      if (error) {
        console.error("Supabase upload error:", error);
        setErrorMsg(String(error.message || error));
        setLoading(false);
        return;
      }

      const { data: getData, error: getError } = await supabase.storage
        .from("images")
        .getPublicUrl(filePath);

      if (getError) {
        console.error("getPublicUrl error:", getError);
        setErrorMsg(String(getError.message || getError));
        setLoading(false);
        return;
      }

      // getData.publicUrl is the URL returned by Supabase
      // when using public buckets. If your bucket is private, use createSignedUrl.
      // Show the returned value or a friendly message if missing.
      const publicUrl = (getData as any)?.publicUrl ?? null;

      if (!publicUrl) {
        setErrorMsg(
          "No public URL returned (check bucket permissions).\n" +
            JSON.stringify(getData)
        );
      } else {
        setUrl(publicUrl);
        console.log("Uploaded Image URL:", publicUrl);
      }
    } catch (err: any) {
      console.error("Upload handler error:", err);
      setErrorMsg(String(err?.message ?? err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-semibold mb-6">Supabase Upload Test</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="mb-4"
      />

      {loading && <p>Uploading...</p>}

      {errorMsg && (
        <div className="mt-4 text-red-600 whitespace-pre-wrap">
          <strong>Error:</strong>
          <div>{errorMsg}</div>
        </div>
      )}

      {url && (
        <div className="mt-4">
          <p>Uploaded successfully!</p>
          <img src={url} className="w-64 mt-3 rounded-lg border" />
          <p className="mt-2 text-sm break-all">{url}</p>
        </div>
      )}
    </div>
  );
}
