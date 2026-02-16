"use client";

interface SuccessScreenProps {
    sentTo: string;
    onReset: () => void;
}

export default function SuccessScreen({ sentTo, onReset }: SuccessScreenProps) {
    return (
        <div className="card">
            <div className="success-screen">
                <div className="success-icon">✅</div>
                <h2 className="success-title">Email Sent!</h2>
                <p className="success-message">
                    Your personalized email has been successfully sent to{" "}
                    <span className="success-email">{sentTo}</span> with your resume
                    attached.
                </p>
                <div className="success-divider" />
                <p
                    className="success-message"
                    style={{ fontSize: "0.85rem", marginTop: "4px" }}
                >
                    Good luck with your application! 🚀
                </p>
                <button
                    type="button"
                    className="btn btn--primary"
                    onClick={onReset}
                    style={{ marginTop: "16px" }}
                >
                    ✨ Generate Another
                </button>
            </div>
        </div>
    );
}
