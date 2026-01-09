import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiInstagram, FiFacebook, FiYoutube, FiSend } from 'react-icons/fi';
import { FaWhatsapp, FaTiktok } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { label: 'Open Trip 3H2M', path: '/paket/open-trip-3d2n' },
        { label: 'Open Trip 4H3M', path: '/paket/open-trip-4d3n' },
        { label: 'Private Derawan', path: '/paket/private-standart' },
        { label: 'Private Maratua', path: '/paket/maratua-paradise' }
    ];

    const serviceLinks = [
        { label: 'Sewa Speed Boat', path: '/layanan/speedboat' },
        { label: 'Sewa Mobil', path: '/layanan/mobil' },
        { label: 'Cottage & Penginapan', path: '/layanan/cottage' },
        { label: 'Resort Island', path: '/layanan/resort' }
    ];

    const infoLinks = [
        { label: 'Tentang Kami', path: '/tentang' },
        { label: 'Explore Derawan', path: '/explore' },
        { label: 'Rute Transportasi', path: '/rute' },
        { label: 'Story & Blog', path: '/story' }
    ];

    const socialLinks = [
        { icon: <FiInstagram />, label: 'Instagram', url: 'https://instagram.com/derawantour' },
        { icon: <FaWhatsapp />, label: 'WhatsApp', url: 'https://wa.me/6281234567890' },
        { icon: <FiFacebook />, label: 'Facebook', url: 'https://facebook.com/derawantour' },
        { icon: <FaTiktok />, label: 'TikTok', url: 'https://tiktok.com/@derawantour' },
        { icon: <FiYoutube />, label: 'YouTube', url: 'https://youtube.com/@derawantour' }
    ];

    const partners = [
        { name: 'Garuda Indonesia', logo: '✈️' },
        { name: 'Lion Air', logo: '🦁' },
        { name: 'ASITA', logo: '🏢' },
        { name: 'Kemenparekraf', logo: '🇮🇩' }
    ];

    return (
        <footer className="footer">
            {/* Newsletter Section */}
            <div className="footer-newsletter">
                <div className="container">
                    <div className="newsletter-content">
                        <div className="newsletter-text">
                            <h3>Dapatkan Info & Promo Terbaru</h3>
                            <p>Subscribe untuk mendapatkan update paket wisata dan promo menarik langsung ke email kamu.</p>
                        </div>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Masukkan email kamu" required />
                            <button type="submit" className="btn btn-accent">
                                <FiSend />
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* Company Info */}
                        <div className="footer-col footer-about">
                            <Link to="/" className="footer-logo">
                                <div className="logo-icon">
                                    <svg viewBox="0 0 40 40" fill="none">
                                        <circle cx="20" cy="20" r="18" fill="url(#footerLogoGradient)" />
                                        <path d="M10 22 Q15 18 20 22 Q25 26 30 22" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                                        <path d="M8 27 Q15 23 20 27 Q25 31 32 27" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
                                        <circle cx="20" cy="14" r="4" fill="white" />
                                        <defs>
                                            <linearGradient id="footerLogoGradient" x1="0" y1="0" x2="40" y2="40">
                                                <stop offset="0%" stopColor="#0EA5E9" />
                                                <stop offset="100%" stopColor="#14B8A6" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <div className="logo-text">
                                    <span className="logo-name">Derawan Tour</span>
                                    <span className="logo-tagline">& Travel</span>
                                </div>
                            </Link>
                            <p className="footer-desc">
                                Kami adalah travel agent terpercaya untuk destinasi wisata Kepulauan Derawan, Maratua,
                                dan sekitarnya. Berpengalaman sejak 2015 melayani ribuan wisatawan domestik & mancanegara.
                            </p>
                            <div className="footer-contact">
                                <div className="contact-item">
                                    <FiMapPin />
                                    <span>Jl. Pulau Derawan No. 123, Tanjung Redeb, Berau, Kalimantan Timur</span>
                                </div>
                                <div className="contact-item">
                                    <FiPhone />
                                    <a href="tel:+6281234567890">+62 812-3456-7890</a>
                                </div>
                                <div className="contact-item">
                                    <FiMail />
                                    <a href="mailto:info@derawantour.com">info@derawantour.com</a>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-col">
                            <h4 className="footer-title">Paket Wisata</h4>
                            <ul className="footer-links">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div className="footer-col">
                            <h4 className="footer-title">Layanan</h4>
                            <ul className="footer-links">
                                {serviceLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Info */}
                        <div className="footer-col">
                            <h4 className="footer-title">Informasi</h4>
                            <ul className="footer-links">
                                {infoLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Partners */}
                    <div className="footer-partners">
                        <span className="partners-label">Didukung oleh:</span>
                        <div className="partners-list">
                            {partners.map((partner, index) => (
                                <div key={index} className="partner-item" title={partner.name}>
                                    <span className="partner-logo">{partner.logo}</span>
                                    <span className="partner-name">{partner.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p className="copyright">
                            © {currentYear} Derawan Tour & Travel. All rights reserved.
                        </p>
                        <div className="social-links">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    title={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
