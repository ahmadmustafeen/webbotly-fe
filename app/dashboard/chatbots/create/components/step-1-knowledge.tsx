import { Globe, UploadCloud } from "lucide-react";

interface Step1Props {
    onNext: () => void;
    url?: string;
    setUrl?: (url: string) => void;
    scanMode?: "single" | "nested" | "full";
    setScanMode?: (mode: "single" | "nested" | "full") => void;
    chatbotName?: string;
    setChatbotName?: (name: string) => void;
}

export function Step1Knowledge({
    onNext,
    url,
    setUrl,
    scanMode,
    setScanMode,
    chatbotName,
    setChatbotName,
}: Step1Props) {




    return (
        <>
            <div className="flex mb-5 justify-end pt-4 border-t border-slate-200">
                <button
                    onClick={onNext}
                    className="rounded-lg cursor-pointer bg-[#0B132B] px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#1E293B]"
                >
                    Continue
                </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="mb-8">
                    <label className="mb-2 block font-medium text-slate-900">Website URL</label>
                    <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                            <Globe className="h-5 w-5 text-slate-400" />
                        </div>
                        <span className="absolute left-12 top-1/2 -translate-y-1/2 text-black">
                            https://
                        </span>

                        <input
                            type="text"
                            value={url || ""}
                            onChange={(e) => setUrl?.(e.target.value)}
                            className="block w-full rounded-lg pl-24 border border-slate-200 py-3 pr-4 text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        />
                    </div>
                </div>

                <div className="mb-10">
                    <label className="mb-2 block font-medium text-slate-900">
                        Chatbot name
                    </label>
                    <input
                        type="text"
                        placeholder="Customer Support"
                        value={chatbotName || ""}
                        onChange={(e) => setChatbotName?.(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 py-3 px-4 text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    />
                </div>

                <div className="mb-10">
                    <label className="mb-4 block font-medium text-slate-900">Select scanning option</label>
                    <div className="space-y-3">
                        <label className={`flex cursor-pointer rounded-lg border-2 p-4 transition-all ${scanMode === "single" ? "border-[#0B132B] bg-[#F8FAFC]" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
                            <div className="flex h-5 items-center">
                                <input
                                    type="radio"
                                    name="scan-option"
                                    value="single"
                                    checked={scanMode === "single"}
                                    onChange={() => setScanMode?.("single")}
                                    className="h-4 w-4 border-slate-300 text-[#0B132B] focus:ring-[#0B132B] accent-[#0B132B]"
                                />
                            </div>
                            <div className="ml-3">
                                <span className="block font-medium text-slate-900">Select a single page</span>
                                <span className="block text-sm text-slate-500">Only scan the page that is provided</span>
                            </div>
                        </label>

                        <label className={`flex cursor-pointer rounded-lg border-2 p-4 transition-all ${scanMode === "nested" ? "border-[#0B132B] bg-[#F8FAFC]" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
                            <div className="flex h-5 items-center">
                                <input
                                    type="radio"
                                    name="scan-option"
                                    value="nested"
                                    checked={scanMode === "nested"}
                                    onChange={() => setScanMode?.("nested")}
                                    className="h-4 w-4 border-slate-300 text-[#0B132B] focus:ring-[#0B132B] accent-[#0B132B]"
                                />
                            </div>
                            <div className="ml-3">
                                <span className="block font-medium text-slate-900">Scan bunch of pages</span>
                                <span className="block text-sm text-slate-500">Scan all nested pages from the provided url</span>
                            </div>
                        </label>

                        <label className={`flex cursor-pointer rounded-lg border-2 p-4 transition-all ${scanMode === "full" ? "border-[#0B132B] bg-[#F8FAFC]" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
                            <div className="flex h-5 items-center">
                                <input
                                    type="radio"
                                    name="scan-option"
                                    value="full"
                                    checked={scanMode === "full"}
                                    onChange={() => setScanMode?.("full")}
                                    className="h-4 w-4 border-slate-300 text-[#0B132B] focus:ring-[#0B132B] accent-[#0B132B]"
                                />
                            </div>
                            <div className="ml-3">
                                <span className="block font-medium text-slate-900">Scan full website</span>
                                <span className="block text-sm text-slate-500">Scan all pages from the provided url</span>
                            </div>
                        </label>
                    </div>
                </div>

                <div className="relative mb-10">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-white px-4 text-sm text-slate-400">AND/OR</span>
                    </div>
                </div>

                <div className="mb-10">
                    <label className="mb-2 block font-medium text-slate-900">Upload PDF Documents</label>
                    <p className="mb-4 text-sm text-slate-500">Upload PDF files to train your chatbot on specific documents</p>
                    <div className="group flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-10 transition-colors hover:border-[#0B132B] hover:bg-slate-100">
                        <div className="mb-2 rounded-full p-2 text-slate-400 group-hover:text-[#0B132B]">
                            <UploadCloud className="h-8 w-8" />
                        </div>
                        <div className="text-center">
                            <span className="font-medium text-[#0B132B]">Click to upload</span>{" "}
                            <span className="text-slate-500">or drag and drop</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">PDF up to 10MB</p>
                    </div>
                </div>


            </div>
        </>

    );
}

