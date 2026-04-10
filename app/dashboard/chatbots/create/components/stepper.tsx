import { ChevronRight } from "lucide-react";

interface StepperProps {
    currentStep: number;
}

export function Stepper({ currentStep }: StepperProps) {
    const steps = [
        { num: 1, text: "Add knowledge source" },
        { num: 2, text: "Select pages" },
        { num: 3, text: "Select personality" },
        { num: 4, text: "Select Theme" },
        { num: 5, text: "Add welcome message" },
    ];

    return (
        <div className="mb-10 flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
            {steps.map((step, index) => {
                const isActive = step.num === currentStep;
                const isCompleted = step.num < currentStep;

                return (
                    <div key={step.num} className="flex items-center gap-2 whitespace-nowrap">
                        <div
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${isActive || isCompleted
                                    ? "bg-[#0754ff] text-white border-0"
                                    : "border border-slate-300 text-slate-400 bg-white"
                                }`}
                        >
                            {isCompleted ? "✓" : step.num}
                        </div>
                        <span
                            className={`text-sm ${isActive || isCompleted ? "font-medium text-[#0B132B]" : "text-slate-400"
                                }`}
                        >
                            {step.text}
                        </span>
                        {index < steps.length - 1 && (
                            <ChevronRight className="h-4 w-4 text-slate-300 mx-1 shrink-0" />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
