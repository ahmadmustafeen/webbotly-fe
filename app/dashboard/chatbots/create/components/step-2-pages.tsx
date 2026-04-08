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
  isCrawling?: boolean;
  progress: number
  pages: { id: number; title: string; url: string }[],
  setPages: Dispatch<SetStateAction<{ id: number; title: string; url: string }[]>>,
}

export function Step2Pages({
  onNext,
  onBack,
  urlToCrawl,
  scanMode,
  selectedPageUrls,
  pages,
  setPages,
  isCrawling,
  progress,
  setSelectedPageUrls,
  isProcessing,
}: Step2Props) {
  const [didInitSelection, setDidInitSelection] = useState(false);



  function getPageFromUrl(fullUrl: string) {
    try {
      const url = new URL(fullUrl);
      return url.pathname.replace("/", "") + url.search + url.hash;
    } catch (err) {
      console.error("Invalid URL:", fullUrl);
      return null;
    }
  }

  useEffect(() => {
    if (isCrawling) return;
    if (!pages.length) return;
    if (didInitSelection) return;
    if (selectedPageUrls.length > 0) return;

    setSelectedPageUrls(pages.map((p) => p.url));
    setDidInitSelection(true);
  }, [didInitSelection, isCrawling, pages, selectedPageUrls.length, setSelectedPageUrls]);

  return (
    <>
      <div className="flex mb-5 items-center justify-between pt-6 border-t border-slate-200">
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
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">

        <div className="mb-6">
          <p className="text-sm font-medium text-slate-700">
            {isCrawling ? "Scanning for pages..." : `${pages.length} pages found`}
          </p>
        </div>


        <div className="pr-2 custom-scrollbar space-y-3 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pages.map((page) => (
              <div
                key={page.id}
                className="flex items-center justify-between rounded-lg border-2 border-[#0B132B] p-4 transition-all animate-in fade-in zoom-in-95 duration-300"
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-400">
                    <a href={page.url} target="_blank">
                      <FileText className="h-5 w-5" />
                    </a>
                  </div>
                  <div className="min-w-0 pr-2">
                    <h4 className="truncate font-medium text-slate-900">{getPageFromUrl(page.url) ? getPageFromUrl(page.url) : "Home"}</h4>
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
                  <div className="h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#0B132B] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
                </label>
              </div>
            ))}
          </div>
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
    </>

  );
}

