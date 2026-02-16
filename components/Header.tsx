"use client";

export default function Header() {
    return (
        <header className="header">
            <div className="header__logo">
                <div className="header__icon">💼</div>
                <h1 className="header__title">LinkedIn Post Bot</h1>
            </div>
            <p className="header__subtitle">
                AI-powered cold emails from LinkedIn posts — upload your resume, get a personalized email, send it.
            </p>
        </header>
    );
}
