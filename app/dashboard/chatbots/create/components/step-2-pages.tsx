import { useState, useEffect } from "react";
import { FileText } from "lucide-react";

interface Step2Props {
  onNext: () => void;
  onBack: () => void;
}

const dummyPages = [
  { id: 1, title: "Homepage", url: "https://example.com" },
  { id: 2, title: "About Us", url: "https://example.com/about" },
  { id: 3, title: "Products", url: "https://example.com/products" },
  { id: 4, title: "Services", url: "https://example.com/services" },
  { id: 5, title: "Contact", url: "https://example.com/contact" },
  { id: 6, title: "FAQ", url: "https://example.com/faq" },
  { id: 7, title: "Blog", url: "https://example.com/blog" },
  { id: 8, title: "Privacy Policy", url: "https://example.com/privacy" },
];

export function Step2Pages({ onNext, onBack }: Step2Props) {
  const [progress, setProgress] = useState(0);
  const [isCrawling, setIsCrawling] = useState(true);

  useEffect(() => {
    // Simulate crawling progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCrawling(false);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium text-slate-900">
            {isCrawling ? "Crawling Website..." : "Crawling Complete"}
          </span>
          <span className="font-medium text-[#0B132B] transition-all">{progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-[#0B132B] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium text-slate-700">
          {isCrawling ? "Scanning for pages..." : "8 of 8 pages selected"}
        </p>
      </div>

      <div className="max-h-[320px] overflow-y-auto pr-2 custom-scrollbar space-y-3 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isCrawling
            ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border border-slate-200 p-4 animate-pulse bg-slate-50"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-slate-200"></div>
                  <div className="w-full space-y-2">
                    <div className="h-4 w-1/2 rounded bg-slate-200"></div>
                    <div className="h-3 w-3/4 rounded bg-slate-200"></div>
                  </div>
                </div>
              </div>
            ))
            : dummyPages.map((page) => (
              <div
                key={page.id}
                className="flex items-center justify-between rounded-lg border-2 border-[#0B132B] p-4 transition-all animate-in fade-in zoom-in-95 duration-300"
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 pr-2">
                    <h4 className="truncate font-medium text-slate-900">{page.title}</h4>
                    <p className="truncate text-xs text-slate-500">{page.url}</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center shrink-0">
                  <input type="checkbox" className="peer sr-only" defaultChecked />
                  <div className="h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#0B132B] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
                </label>
              </div>
            ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
        <button
          onClick={onBack}
          className="rounded-lg border border-slate-200 bg-white px-6 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={isCrawling}
          className={`rounded-lg px-6 py-2.5 font-medium text-white transition-colors ${isCrawling ? "bg-slate-300 cursor-not-allowed" : "bg-[#0B132B] hover:bg-[#1E293B]"
            }`}
        >
          Continue
        </button>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}} />
    </div >
  );
}
