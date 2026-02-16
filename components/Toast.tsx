"use client";

import { useEffect, useState } from "react";

export interface ToastMessage {
    id: string;
    type: "error" | "success";
    title: string;
    message: string;
}

interface ToastContainerProps {
    toasts: ToastMessage[];
    onRemove: (id: string) => void;
}

function ToastItem({
    toast,
    onRemove,
}: {
    toast: ToastMessage;
    onRemove: (id: string) => void;
}) {
    const [exiting, setExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setExiting(true);
            setTimeout(() => onRemove(toast.id), 300);
        }, 5000);

        return () => clearTimeout(timer);
    }, [toast.id, onRemove]);

    const handleClose = () => {
        setExiting(true);
        setTimeout(() => onRemove(toast.id), 300);
    };

    return (
        <div className={`toast toast--${toast.type} ${exiting ? "toast--exiting" : ""}`}>
            <span className="toast__icon">
                {toast.type === "error" ? "⚠️" : "✅"}
            </span>
            <div className="toast__content">
                <div className="toast__title">{toast.title}</div>
                <div className="toast__message">{toast.message}</div>
            </div>
            <button className="toast__close" onClick={handleClose}>
                ✕
            </button>
        </div>
    );
}

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
    if (toasts.length === 0) return null;

    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
            ))}
        </div>
    );
}
