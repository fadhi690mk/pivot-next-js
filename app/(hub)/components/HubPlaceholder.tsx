"use client";

export default function HubPlaceholder({ title }: { title: string }) {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-slate-900">{title}</h1>
      <p className="text-sm text-slate-500 mt-2">This section is coming soon.</p>
    </div>
  );
}
