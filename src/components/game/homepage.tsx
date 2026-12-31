import Link from "next/link";
import "../ui/homepage.css";

export default function Homepage() {
    return (
        <main className="home-container">

            {/* NAVBAR */}
            <nav className="navbar">
                <Link href="/" className="logo">
                    <span className="logo-icon">♠</span>
                    CARDROOM
                </Link>

                <div className="nav-links">
                    <Link href="/">Ana Sayfa</Link>
                    <a href="#games">Oyunlar</a>
                    <Link href="/about">Hakkında</Link>
                </div>

                <span className="online-status">
                    <span className="status-dot"></span>
                    Oyun platformu
                </span>
            </nav>

            {/* HERO */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-label">
                        ♠ KART OYUNLARI PLATFORMU
                    </span>

                    <h1>
                        Oyunun keyfi,
                        <br />
                        <span>senin elinde.</span>
                    </h1>

                    <p>
                        Sevdiğin klasik kart oyunlarını tek bir platformda
                        keşfet. Masanı seç, oyuna başla ve eğlencenin
                        tadını çıkar.
                    </p>

                    <Link href="/blackjack" className="primary-button">
                        Hemen Oyna <span>→</span>
                    </Link>
                </div>

                <div className="hero-visual">
                    <div className="playing-card card-one">
                        <span> A </span>
                        <strong>♠</strong>
                    </div>

                    <div className="playing-card card-two">
                        <span> K </span>
                        <strong>♥</strong>
                    </div>

                    <div className="playing-card card-three">
                        <span> Q </span>
                        <strong>♦</strong>
                    </div>
                </div>
            </section>

            {/* GAMES */}
            <section className="games-section" id="games">

                <div className="section-heading">
                    <div>
                        <span className="section-label">OYUN KOLEKSİYONU</span>
                        <h2>Oyununu seç</h2>
                    </div>

                    <span className="game-count">01 OYUN</span>
                </div>

                <div className="games-grid">

                    {/* BLACKJACK */}
                    <article className="game-card featured-card">

                        <div className="game-card-top">
                            <span className="game-icon">♠</span>
                            <span className="available-badge">
                                OYNANABİLİR
                            </span>
                        </div>

                        <div className="game-card-content">
                            <span className="game-category">
                                KART OYUNU
                            </span>

                            <h3>Blackjack</h3>

                            <p>
                                21'e ulaş, krupiyeyi geç ve masanın
                                kazananı ol.
                            </p>

                            <Link href="/blackjack" className="game-link">
                                Oyuna Git <span>→</span>
                            </Link>
                        </div>

                    </article>

                    {/* PİŞTİ */}
                    <article className="game-card featured-card">
                        <div className="game-card-top">
                            <span className="game-icon">♦</span>
                            <span className="available-badge">
                                HAZIRLANIYOR
                            </span>
                        </div>
                        <div className="game-card-content">
                            <span className="game-category">
                                kart oyunu
                            </span>
                            <h3>PİŞTİ</h3>
                            <p>
                                Klasik pişti
                            </p>
                            <Link href="/notfound" className="game-link">
                                Oyuna Git <span>→</span>
                            </Link>
                        </div>
                    </article>

                    {/* BATAK */}
                    <article className="game-card featured-card">
                        <div className="game-card-top">
                            <span className="game-icon">♥</span>
                            <span className="available-badge">
                                HAZIRLANIYOR
                            </span>
                        </div>
                        <div className="game-card-content">
                            <span className="game-category">
                                kart oyunu
                            </span>
                            <h3>BATAK</h3>
                            <p>
                                BATAK
                            </p>
                            <Link href="/notfound" className="game-link">
                                Oyuna Git <span>→</span>
                            </Link>
                        </div>
                    </article>

                </div>

                <div className="coming-soon">
                    <span>+</span>
                    <div>
                        <strong>Daha fazla oyun yolda</strong>
                        <p>Yeni kart oyunları yakında eklenecek.</p>
                    </div>
                </div>

            </section>

            {/* FOOTER */}
            <footer className="footer">
                <span>♠ CARDROOM</span>
                <p>Kart oyunlarının buluşma noktası.</p>
                <span className="footer-year">© 2026</span>
            </footer>

        </main>
    );
}
