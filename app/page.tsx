"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import InputForm from "@/components/InputForm";
import EmailPreview from "@/components/EmailPreview";
import SuccessScreen from "@/components/SuccessScreen";
import ToastContainer, { type ToastMessage } from "@/components/Toast";
import { generateEmail, sendEmail, type GenerateResponse } from "@/lib/api";

type Step = "input" | "preview" | "success";

export default function Home() {
  const [step, setStep] = useState<Step>("input");
  const [emailData, setEmailData] = useState<GenerateResponse | null>(null);
  const [sentTo, setSentTo] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (type: "error" | "success", title: string, message: string) => {
      const id = Date.now().toString() + Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, type, title, message }]);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleGenerate = async (postText: string, resumeFile: File) => {
    setIsGenerating(true);
    try {
      const data = await generateEmail(postText, resumeFile);
      setEmailData(data);
      setStep("preview");
      addToast("success", "Email Generated", "Your personalized email is ready for review!");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate email";
      addToast("error", "Generation Failed", message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSend = async (data: {
    to_email: string;
    subject: string;
    body: string;
    resume_path: string;
  }) => {
    setIsSending(true);
    try {
      await sendEmail(data);
      setSentTo(data.to_email);
      setStep("success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send email";
      addToast("error", "Send Failed", message);
    } finally {
      setIsSending(false);
    }
  };

  const handleBack = () => {
    setStep("input");
    setEmailData(null);
  };

  const handleReset = () => {
    setStep("input");
    setEmailData(null);
    setSentTo("");
  };

  const currentStepNumber = step === "input" ? 1 : step === "preview" ? 2 : 3;

  return (
    <div className="app-container">
      <Header />
      <StepIndicator currentStep={currentStepNumber} />

      {step === "input" && (
        <InputForm onGenerate={handleGenerate} isLoading={isGenerating} />
      )}

      {step === "preview" && emailData && (
        <EmailPreview
          emailData={emailData}
          onSend={handleSend}
          onBack={handleBack}
          isLoading={isSending}
        />
      )}

      {step === "success" && (
        <SuccessScreen sentTo={sentTo} onReset={handleReset} />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
