const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface GenerateResponse {
    status: string;
    to_email: string;
    all_emails_found: string[];
    subject: string;
    body: string;
    resume_path: string;
}

export interface SendResponse {
    status: string;
    message: string;
    sent_to: string;
}

export interface SendEmailRequest {
    to_email: string;
    subject: string;
    body: string;
    resume_path: string;
}

export async function generateEmail(
    postText: string,
    resumeFile: File
): Promise<GenerateResponse> {
    const formData = new FormData();
    formData.append("post_text", postText);
    formData.append("resume", resumeFile);

    const res = await fetch(`${API_BASE_URL}/api/generate`, {
        method: "POST",
        body: formData,
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Server error" }));
        throw new Error(err.detail || `Request failed with status ${res.status}`);
    }

    return await res.json();
}

export async function sendEmail(
    data: SendEmailRequest
): Promise<SendResponse> {
    const res = await fetch(`${API_BASE_URL}/api/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Server error" }));
        throw new Error(err.detail || `Request failed with status ${res.status}`);
    }

    return await res.json();
}

export async function checkHealth(): Promise<{ status: string; message: string }> {
    const res = await fetch(`${API_BASE_URL}/`);
    if (!res.ok) {
        throw new Error("API is not reachable");
    }
    return await res.json();
}
