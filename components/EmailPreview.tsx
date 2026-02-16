"use client";

import { useState } from "react";
import type { GenerateResponse } from "@/lib/api";

interface EmailPreviewProps {
    emailData: GenerateResponse;
    onSend: (data: {
        to_email: string;
        subject: string;
        body: string;
        resume_path: string;
    }) => void;
    onBack: () => void;
    isLoading: boolean;
}

export default function EmailPreview({
    emailData,
    onSend,
    onBack,
    isLoading,
}: EmailPreviewProps) {
    const [toEmail, setToEmail] = useState(emailData.to_email);
    const [subject, setSubject] = useState(emailData.subject);
    const [body, setBody] = useState(emailData.body);
    const [editingEmail, setEditingEmail] = useState(false);

    const handleSend = () => {
        onSend({
            to_email: toEmail,
            subject,
            body,
            resume_path: emailData.resume_path,
        });
    };

    if (isLoading) {
        return (
            <div className="card">
                <div className="loading-overlay">
                    <div className="loading-spinner" />
                    <p className="loading-text">
                        Sending your email<span className="loading-dots"></span>
                    </p>
                    <p
                        className="loading-text"
                        style={{ fontSize: "0.82rem", color: "var(--color-text-dim)" }}
                    >
                        Attaching resume and delivering via SMTP...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="card__title">📧 Review Your Email</h2>
            <p className="card__description">
                Review and edit the AI-generated email before sending. Your resume will
                be attached automatically.
            </p>

            {/* Recipient */}
            <div className="form-group">
                <label className="form-label">
                    <span className="form-label__icon">👤</span>
                    Recipient
                </label>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <input
                        type="email"
                        className={`form-input ${!editingEmail ? "form-input--readonly" : ""}`}
                        value={toEmail}
                        onChange={(e) => setToEmail(e.target.value)}
                        readOnly={!editingEmail}
                        style={{ flex: 1 }}
                    />
                    <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => setEditingEmail(!editingEmail)}
                        style={{ padding: "12px 16px", fontSize: "0.85rem" }}
                    >
                        {editingEmail ? "Done" : "Edit"}
                    </button>
                </div>

                {/* Email Chips */}
                {emailData.all_emails_found.length > 1 && (
                    <>
                        <div className="section-label" style={{ marginTop: "12px" }}>
                            All emails found in post
                        </div>
                        <div className="email-chips">
                            {emailData.all_emails_found.map((email) => (
                                <button
                                    key={email}
                                    type="button"
                                    className={`email-chip ${email === toEmail ? "email-chip--active" : ""
                                        }`}
                                    onClick={() => {
                                        setToEmail(email);
                                        setEditingEmail(false);
                                    }}
                                >
                                    📧 {email}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Subject */}
            <div className="form-group">
                <label className="form-label">
                    <span className="form-label__icon">✏️</span>
                    Subject
                </label>
                <input
                    type="text"
                    className="form-input"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />
            </div>

            {/* Body */}
            <div className="form-group">
                <label className="form-label">
                    <span className="form-label__icon">📝</span>
                    Email Body
                </label>
                <textarea
                    className="form-textarea form-textarea--large"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={12}
                />
            </div>

            {/* Resume attachment indicator */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 14px",
                    background: "var(--color-primary-light)",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "20px",
                    fontSize: "0.85rem",
                    color: "var(--color-primary)",
                }}
            >
                📎 Resume will be attached automatically
            </div>

            {/* Actions */}
            <div className="btn-group">
                <button type="button" className="btn btn--ghost" onClick={onBack}>
                    ← Regenerate
                </button>
                <button
                    type="button"
                    className="btn btn--success"
                    style={{ flex: 1 }}
                    onClick={handleSend}
                    disabled={!toEmail || !subject || !body}
                >
                    📧 Send Email
                </button>
            </div>
        </div>
    );
}
