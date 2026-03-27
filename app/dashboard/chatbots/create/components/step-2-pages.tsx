import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import { FileText } from "lucide-react";

interface Step2Props {
  onNext: () => void;
  onBack: () => void;
  urlToCrawl?: string;
  scanMode?: "single" | "nested" | "full";
  selectedPageUrls: string[];
  setSelectedPageUrls: Dispatch<SetStateAction<string[]>>;
  isProcessing?: boolean;
}

export function Step2Pages({
  onNext,
  onBack,
  urlToCrawl,
  scanMode,
  selectedPageUrls,
  setSelectedPageUrls,
  isProcessing,
}: Step2Props) {
  const [progress, setProgress] = useState(0);
  const [isCrawling, setIsCrawling] = useState(true);
  const [pages, setPages] = useState<{ id: number; title: string; url: string }[]>([]);
  const [didInitSelection, setDidInitSelection] = useState(false);

  useEffect(() => {
    if (!urlToCrawl) {
      setIsCrawling(false);
      return;
    }

    setDidInitSelection(false);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev;
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 500);

    const startCrawling = async () => {
      try {
        const token = document.cookie
          .split("; ")
          .find((row) => row.startsWith("accessToken="))
          ?.split("=")[1];

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/crawler/pages?url=${encodeURIComponent(
            urlToCrawl
          )}&mode=${scanMode || "full"}`,
          {
            headers: {
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            credentials: "include",
          }
        );

        if (!response.body) return;

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            setIsCrawling(false);
            clearInterval(interval);
            break;
          }

          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split("\n\n");
          buffer = parts.pop() || "";

          for (const part of parts) {
            if (part.includes("event: error")) {
              setIsCrawling(false);
              clearInterval(interval);
              return;
            }
            if (part.includes("event: done")) {
              setIsCrawling(false);
              setProgress(100);
              clearInterval(interval);
              return;
            }

            if (part.startsWith("data: ")) {
              try {
                const jsonStr = part.replace("data: ", "").trim();
                const newUrls: { urls: string[] } = JSON.parse(jsonStr);

                if (newUrls.urls) {
                  setPages((prev) => {
                    const existingUrls = new Set(prev.map((p) => p.url));
                    const added: typeof prev = [];
                    let lastId = prev.length > 0 ? Math.max(...prev.map((p) => p.id)) : 0;

                    newUrls.urls.forEach((u) => {
                      if (!existingUrls.has(u)) {
                        added.push({ id: ++lastId, title: "Crawled Page", url: u });
                        existingUrls.add(u);
                      }
                    });

                    return [...prev, ...added];
                  });
                }
              } catch (e) { }
            }
          }
        }
      } catch (err) {
        setIsCrawling(false);
        clearInterval(interval);
      }
    };

    startCrawling();

    return () => {
      clearInterval(interval);
    };
  }, [urlToCrawl]);

  useEffect(() => {
    if (isCrawling) return;
    if (!pages.length) return;
    if (didInitSelection) return;
    if (selectedPageUrls.length > 0) return;

    setSelectedPageUrls(pages.map((p) => p.url));
    setDidInitSelection(true);
  }, [didInitSelection, isCrawling, pages, selectedPageUrls.length, setSelectedPageUrls]);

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
          {isCrawling ? "Scanning for pages..." : `${pages.length} pages found`}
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
            : pages.map((page) => (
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
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={selectedPageUrls.includes(page.url)}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setSelectedPageUrls((prev) => {
                        const set = new Set(prev);
                        if (checked) set.add(page.url);
                        else set.delete(page.url);
                        return Array.from(set);
                      });
                    }}
                  />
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
          disabled={isCrawling || isProcessing}
          className={`rounded-lg px-6 py-2.5 font-medium text-white transition-colors ${isCrawling ? "bg-slate-300 cursor-not-allowed" : "bg-[#0B132B] hover:bg-[#1E293B]"
            }`}
        >
          {isProcessing ? "Processing..." : "Continue"}
        </button>
      </div>

      <style
        dangerouslySetInnerHTML={{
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
      `,
        }}
      />
    </div >
  );
}

