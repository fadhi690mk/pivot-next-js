"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getApiUrl, getAccessToken } from "@/lib/api";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function InvoicePrintPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : null;
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!id) return;
    const token = getAccessToken();
    const url = getApiUrl(`/api/invoices/${id}/download/`);
    fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load invoice");
        return res.text();
      })
      .then(setHtml)
      .catch(() => setError("Failed to load invoice"));
  }, [id]);

  useEffect(() => {
    if (!html || !iframeRef.current) return;
    const iframe = iframeRef.current;
    const onLoad = () => {
      try {
        iframe.contentWindow?.print();
      } catch {
        // ignore
      }
    };
    iframe.addEventListener("load", onLoad);
    return () => iframe.removeEventListener("load", onLoad);
  }, [html]);

  if (error) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <p className="text-red-600 mb-4">{error}</p>
        <Link href="/hub/invoices" className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium">
          <ArrowLeft className="h-4 w-4" /> Back to Invoices
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-[400px]">
      <div className="flex-none flex items-center justify-between gap-4 p-4 bg-white border-b border-slate-200 print:hidden">
        <Link
          href="/hub/invoices"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Invoices
        </Link>
        <button
          type="button"
          onClick={() => iframeRef.current?.contentWindow?.print()}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800"
        >
          Print / Save as PDF
        </button>
      </div>
      <div className="flex-1 min-h-0 relative bg-slate-100">
        {!html ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            title="Invoice"
            srcDoc={html}
            className="w-full h-full border-0 bg-white"
          />
        )}
      </div>
    </div>
  );
}
