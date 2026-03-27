"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stepper } from "./components/stepper";
import { Step1Knowledge } from "./components/step-1-knowledge";
import { Step2Pages } from "./components/step-2-pages";
import { Step3Personality } from "./components/step-3-personality";
import { Step4Theme } from "./components/step-4-theme";
import { Step5Welcome } from "./components/step-5-welcome";
import { ChatbotPreview } from "./components/chatbot-preview";
import { CreateChatbotPhaseModal } from "./components/create-chatbot-phase-modal";

export default function CreateChatbotPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [urlToCrawl, setUrlToCrawl] = useState("");
    const [scanMode, setScanMode] = useState<"single" | "nested" | "full">("full");

    // Shared state for preview synchronization
    const [chatbotName, setChatbotName] = useState("Chatbot 1");
    const [selectedPageUrls, setSelectedPageUrls] = useState<string[]>([]);
    const [selectedPersonalityId, setSelectedPersonalityId] = useState<string>("");
    const [knowledgeContent, setKnowledgeContent] = useState<any>(null);

    const [isStep2Fetching, setIsStep2Fetching] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
    const [creationPhaseOpen, setCreationPhaseOpen] = useState(false);
    const [creationPhaseMessage, setCreationPhaseMessage] = useState(
        "Streaming & saving knowledge..."
    );

    const [activeTheme, setActiveTheme] = useState("light");
    const [themeColor, setThemeColor] = useState("#003552");
    const [avatarStyle, setAvatarStyle] = useState("circle");
    const [bubbleStyle, setBubbleStyle] = useState("rounded");
    const [position, setPosition] = useState("right");
    const [welcomeMessage, setWelcomeMessage] = useState(
        "Hello! 👋\nI'm here to help you find the right solution.\nWhat can I assist you with today?"
    );

    const handleNext = () => {
        if (currentStep < 5) setCurrentStep(currentStep + 1);
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const getAccessToken = () => {
        return document.cookie
            .split("; ")
            .find((row) => row.startsWith("accessToken="))
            ?.split("=")[1];
    };

    // Step2 Continue: fetch crawler saved data and keep selection-based knowledge payload.
    const handleContinueFromStep2 = async () => {
        if (isStep2Fetching) return;
        setIsStep2Fetching(true);

        try {
            const token = getAccessToken();

            // Confirm endpoint integration.
            const res = await fetch(`${API_URL}/api/crawler/fetch`, {
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                credentials: "include",
            });

            const crawlerJson = await res.json().catch(() => ({}));

            // Backend currently returns pages list; for now we build content payload from selection.
            const selectedPagesFromBackend = Array.isArray(
                crawlerJson?.pages
            )
                ? crawlerJson.pages.filter((p: any) =>
                    selectedPageUrls.includes(p.url)
                )
                : [];

            setKnowledgeContent({
                crawler: crawlerJson ?? null,
                selectedPageUrls,
                selectedPages: selectedPagesFromBackend,
            });

            setCurrentStep(3);
        } finally {
            setIsStep2Fetching(false);
        }
    };

    const handleCreateChatbot = async () => {
        if (isCreating) return;
        setIsCreating(true);
        setCreationPhaseOpen(true);
        setCreationPhaseMessage("Creating chatbot...");

        try {
            const token = getAccessToken();

            // Testing: do NOT call /api/content (OpenAI can fail). Use dummy content based on selection.
            const contentPayload =
                knowledgeContent ?? {
                    test: true,
                    selectedPageUrls,
                };

            const payload = {
                name: chatbotName || "chatbot",
                personalityId: selectedPersonalityId,
                theme: {},
                content: contentPayload,
                initialMessage: welcomeMessage,
            };

            const createRes = await fetch(`${API_URL}/api/chatbot/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                credentials: "include",
                body: JSON.stringify(payload),
            });

            if (!createRes.ok) {
                const errJson = await createRes.json().catch(() => ({}));
                throw new Error(errJson?.error || "Failed to create chatbot");
            }

            router.push("/dashboard/chatbots");
        } catch (e: any) {
            setCreationPhaseMessage(`Error: ${e?.message || "Failed to create"}`);
        } finally {
            setIsCreating(false);
            setCreationPhaseOpen(false);
        }
    };

    return (
        <div className="p-6 md:p-8 lg:p-10 max-w-7xl mx-auto">
            <CreateChatbotPhaseModal
                open={creationPhaseOpen}
                isCreating={isCreating}
                message={creationPhaseMessage}
            />
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-slate-900">
                    {currentStep === 1 && "Create New Chatbot"}
                    {currentStep === 2 && "Crawling Website"}
                    {currentStep === 3 && "Customise Your Chatbot"}
                    {currentStep === 4 && "Customise Theme"}
                    {currentStep === 5 && "Welcome Message"}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    {currentStep === 1 && "Set up your chatbot by providing the website information or uploading documents"}
                    {currentStep === 2 && "Crawling complete! Select the pages you want to include in your chatbot's knowledge base."}
                    {currentStep === 3 && "Choose a personality that best fits your brand and business goals"}
                    {currentStep === 4 && "Choose a theme and customize the appearance of your chatbot"}
                    {currentStep === 5 && "Choose or customize the first message your visitors will see"}
                </p>
            </div>

            <Stepper currentStep={currentStep} />

            <div className={`flex flex-col ${position === "left" && currentStep >= 4 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-8 items-start`}>
                <div className={`w-full ${currentStep >= 4 ? "lg:w-2/3" : "max-w-5xl"}`}>
                    {currentStep === 1 && <Step1Knowledge
                        onNext={handleNext}
                        url={urlToCrawl}
                        setUrl={setUrlToCrawl}
                        scanMode={scanMode}
                        setScanMode={setScanMode}
                        chatbotName={chatbotName}
                        setChatbotName={setChatbotName}
                    />}
                    {currentStep === 2 && <Step2Pages
                        onNext={handleContinueFromStep2}
                        onBack={handleBack}
                        urlToCrawl={urlToCrawl}
                        scanMode={scanMode}
                        selectedPageUrls={selectedPageUrls}
                        setSelectedPageUrls={setSelectedPageUrls}
                        isProcessing={isStep2Fetching}
                    />}
                    {currentStep === 3 && (
                        <Step3Personality
                            onNext={handleNext}
                            onBack={handleBack}
                            selectedPersonalityId={selectedPersonalityId}
                            setSelectedPersonalityId={setSelectedPersonalityId}
                        />
                    )}
                    {currentStep === 4 && (
                        <Step4Theme
                            onNext={handleNext}
                            onBack={handleBack}
                            activeTheme={activeTheme}
                            setActiveTheme={setActiveTheme}
                            themeColor={themeColor}
                            setThemeColor={setThemeColor}
                            avatarStyle={avatarStyle}
                            setAvatarStyle={setAvatarStyle}
                            bubbleStyle={bubbleStyle}
                            setBubbleStyle={setBubbleStyle}
                            position={position}
                            setPosition={setPosition}
                        />
                    )}
                    {currentStep === 5 && (
                        <Step5Welcome
                            onComplete={handleCreateChatbot}
                            onBack={handleBack}
                            welcomeMessage={welcomeMessage}
                            setWelcomeMessage={setWelcomeMessage}
                            isCreating={isCreating}
                        />
                    )}
                </div>

                {currentStep >= 4 && (
                    <div className="w-full lg:w-1/3 hidden md:block">
                        <ChatbotPreview
                            activeTheme={activeTheme}
                            themeColor={themeColor}
                            avatarStyle={avatarStyle}
                            bubbleStyle={bubbleStyle}
                            welcomeMessage={welcomeMessage}
                            botName={chatbotName}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

