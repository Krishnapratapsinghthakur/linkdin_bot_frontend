"use client";

interface StepIndicatorProps {
    currentStep: number; // 1, 2, or 3
}

const steps = [
    { number: 1, label: "Input" },
    { number: 2, label: "Preview" },
    { number: 3, label: "Sent" },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
    return (
        <div className="step-indicator">
            {steps.map((step, index) => {
                const isActive = step.number === currentStep;
                const isCompleted = step.number < currentStep;

                return (
                    <div key={step.number} style={{ display: "flex", alignItems: "center", flex: index < steps.length - 1 ? 1 : "none" }}>
                        <div className="step-indicator__step">
                            <div
                                className={`step-indicator__dot ${isActive
                                        ? "step-indicator__dot--active"
                                        : isCompleted
                                            ? "step-indicator__dot--completed"
                                            : ""
                                    }`}
                            >
                                {isCompleted ? "✓" : step.number}
                            </div>
                            <span
                                className={`step-indicator__label ${isActive
                                        ? "step-indicator__label--active"
                                        : isCompleted
                                            ? "step-indicator__label--completed"
                                            : ""
                                    }`}
                            >
                                {step.label}
                            </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`step-indicator__line ${isCompleted ? "step-indicator__line--completed" : ""
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
