export default function Hero() {
    return (
        <div className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">
                    Understand Your Medical Reports <br />
                    <span className="hero-gradient">Without the Confusion</span>
                </h1>
                <p className="hero-subtitle">
                    Upload your blood test, lab result, or doctor's note.
                    Our AI analyzes complex medical jargon and translates it into simple,
                    patient-friendly language you can actually trust.
                </p>

                <div className="trust-badges">
                    <div className="badge">
                        <span className="check">✓</span> Private & Encrypted
                    </div>
                    <div className="badge">
                        <span className="check">✓</span> 98% Accuracy
                    </div>
                    <div className="badge">
                        <span className="check">✓</span> Reviewed by Doctors
                    </div>
                </div>
            </div>
        </div>
    );
}
