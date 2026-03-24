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

export default function CreateChatbotPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);

    // Shared state for preview synchronization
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

    const handleComplete = () => {
        router.push("/dashboard/chatbots");
    };

    return (
        <div className="p-6 md:p-8 lg:p-10 max-w-7xl mx-auto">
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
                    {currentStep === 1 && <Step1Knowledge onNext={handleNext} />}
                    {currentStep === 2 && <Step2Pages onNext={handleNext} onBack={handleBack} />}
                    {currentStep === 3 && <Step3Personality onNext={handleNext} onBack={handleBack} />}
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
                            onComplete={handleComplete}
                            onBack={handleBack}
                            welcomeMessage={welcomeMessage}
                            setWelcomeMessage={setWelcomeMessage}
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
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
