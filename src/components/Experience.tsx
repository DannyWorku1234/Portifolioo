export default function Experience() {
    return (
        <section id="experience" style={{ padding: '100px 0', borderTop: '1px solid #1a1a1a' }}>
            <div className="container">
                <h2 className="section-title mono">
                    <span className="text-accent">04.</span> Experience
                </h2>

                <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Item 1 */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>Security Auditor <span className="text-accent">@ Insa</span></h3>
                        <p className="mono text-secondary" style={{ fontSize: '0.9rem' }}>2025 - Present</p>
                        <ul style={{ paddingLeft: '1.2rem', color: '#a3a3a3' }}>
                            <li style={{ marginBottom: '0.5rem' }}>• Conducting regular penetration tests on web & mobile applications.</li>

                            <li>• Mentoring junior developers on secure coding practices.</li>
                        </ul>
                    </div>

                    {/* Item 2 */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>Penetration Tester <span className="text-accent">@ Afrocytech</span></h3>
                        <p className="mono text-secondary" style={{ fontSize: '0.9rem' }}>2023 - 2025</p>
                        <ul style={{ paddingLeft: '1.2rem', color: '#a3a3a3' }}>
                            <li style={{ marginBottom: '0.5rem' }}>• Performed black-box and gray-box assessments for clients.</li>
                            <li>• Discovered and reported critical vulnerabilities in enterprise software.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
