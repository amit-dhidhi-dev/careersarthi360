export default function TermsOfService() {
    return (
        <div className="container" style={{ padding: '60px 20px', maxWidth: 800 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 30 }}>Terms of Service</h1>
            <div className="flex-col" style={{ gap: 24, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                <section>
                    <h2 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>1. Acceptance of Terms</h2>
                    <p>By accessing CareerSarthi360, you agree to be bound by these terms. Our platform provides information for educational and career assistance purposes only.</p>
                </section>
                <section>
                    <h2 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>2. User Responsibilities</h2>
                    <p>Users are responsible for verifying the authenticity of job notifications directly from official government sources before applying. CareerSarthi360 is an aggregator and facilitator.</p>
                </section>
                <section>
                    <h2 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>3. AI Guidance (Saarthi)</h2>
                    <p>Our AI chatbot provides suggestions based on available data. It should be used as a supplementary tool and not as a substitute for professional legal or career advice.</p>
                </section>
                <section style={{ borderTop: '1px solid var(--border-light)', paddingTop: 24, marginTop: 24 }}>
                    <p>© 2026 CareerSarthi360. All Rights Reserved.</p>
                </section>
            </div>
        </div>
    );
}
