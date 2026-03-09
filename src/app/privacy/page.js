export default function PrivacyPolicy() {
    return (
        <div className="container" style={{ padding: '60px 20px', maxWidth: 800 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 30 }}>Privacy Policy</h1>
            <div className="flex-col" style={{ gap: 24, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                <section>
                    <h2 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>1. Information We Collect</h2>
                    <p>At CareerSarthi360, we collect information you provide directly to us when creating an account, such as your name, email address, and preferences. We also collect usage data to improve our career matching algorithms.</p>
                </section>
                <section>
                    <h2 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>2. How We Use Your Information</h2>
                    <p>Your data is used to personalize your job search experience, provide AI-powered career guidance via Saarthi, and notify you of relevant exam updates. We do not sell your personal data to third parties.</p>
                </section>
                <section>
                    <h2 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>3. Cookies & Tracking</h2>
                    <p>We use essential cookies to maintain your session and security. We also use analytics tools to understand platform performance. You can manage cookie preferences via your browser settings.</p>
                </section>
                <section style={{ borderTop: '1px solid var(--border-light)', paddingTop: 24, marginTop: 24 }}>
                    <p>Last updated: March 8, 2026. For any queries, contact support@careersarthi360.com</p>
                </section>
            </div>
        </div>
    );
}
