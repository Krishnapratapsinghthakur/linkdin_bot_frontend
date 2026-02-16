"use client";

import { useState, useRef, useCallback } from "react";

interface InputFormProps {
    onGenerate: (postText: string, resumeFile: File) => void;
    isLoading: boolean;
}

export default function InputForm({ onGenerate, isLoading }: InputFormProps) {
    const [postText, setPostText] = useState("");
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [dragOver, setDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const isValid = postText.trim().length > 20 && resumeFile !== null;

    const handleFileChange = useCallback((file: File | null) => {
        if (file && file.type === "application/pdf") {
            setResumeFile(file);
        }
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files[0];
            handleFileChange(file);
        },
        [handleFileChange]
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isValid && resumeFile) {
            onGenerate(postText, resumeFile);
        }
    };

    const removeFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setResumeFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    if (isLoading) {
        return (
            <div className="card">
                <div className="loading-overlay">
                    <div className="loading-spinner" />
                    <p className="loading-text">
                        Generating your personalized email<span className="loading-dots"></span>
                    </p>
                    <p className="loading-text" style={{ fontSize: "0.82rem", color: "var(--color-text-dim)" }}>
                        AI is analyzing the post and your resume...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <form className="card" onSubmit={handleSubmit}>
            <h2 className="card__title">📝 Compose Your Email</h2>
            <p className="card__description">
                Paste a LinkedIn hiring post and upload your resume. Our AI will craft a
                personalized cold email for you.
            </p>

            <div className="form-group">
                <label className="form-label">
                    <span className="form-label__icon">💬</span>
                    LinkedIn Post Text
                </label>
                <textarea
                    className="form-textarea"
                    placeholder="Paste the full LinkedIn post text here... Make sure it contains an email address (e.g., hr@company.com)"
                    rows={6}
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    disabled={isLoading}
                />
                <span
                    style={{
                        fontSize: "0.75rem",
                        color:
                            postText.length > 0 && postText.length <= 20
                                ? "var(--color-warning)"
                                : "var(--color-text-dim)",
                        marginTop: "4px",
                        display: "block",
                    }}
                >
                    {postText.length > 0 && postText.length <= 20
                        ? `Need at least 20 characters (${postText.length}/20)`
                        : `${postText.length} characters`}
                </span>
            </div>

            <div className="form-group">
                <label className="form-label">
                    <span className="form-label__icon">📄</span>
                    Resume (PDF)
                </label>
                <div
                    className={`file-upload ${dragOver ? "file-upload--dragover" : ""} ${resumeFile ? "file-upload--has-file" : ""
                        }`}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                >
                    {resumeFile ? (
                        <div className="file-upload__filename">
                            <span>📎 {resumeFile.name}</span>
                            <button
                                type="button"
                                className="file-upload__remove"
                                onClick={removeFile}
                                title="Remove file"
                            >
                                ✕
                            </button>
                        </div>
                    ) : (
                        <>
                            <span className="file-upload__icon">📂</span>
                            <p className="file-upload__text">
                                <strong>Click to upload</strong> or drag and drop your resume
                            </p>
                            <p className="file-upload__text" style={{ fontSize: "0.8rem", marginTop: "4px" }}>
                                PDF files only
                            </p>
                        </>
                    )}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                    />
                </div>
            </div>

            <button
                type="submit"
                className="btn btn--primary btn--full"
                disabled={!isValid || isLoading}
            >
                ✨ Generate Email
            </button>
        </form>
    );
}
