import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
    }, [location]);

    const menuItems = [
        {
            label: 'Paket Wisata',
            children: [
                {
                    category: 'Open Trip',
                    items: [
                        { label: 'Derawan 3H2M', path: '/paket/open-trip-3d2n' },
                        { label: 'Derawan 4H3M', path: '/paket/open-trip-4d3n' }
                    ]
                },
                {
                    category: 'Private Derawan',
                    items: [
                        { label: 'Standart Cottage', path: '/paket/private-standart' },
                        { label: 'Reza Cottage', path: '/paket/private-reza' },
                        { label: 'Alfit Cottage', path: '/paket/private-alfit' }
                    ]
                },
                {
                    category: 'Private Maratua',
                    items: [
                        { label: 'Maratua Paradise Resort', path: '/paket/maratua-paradise' },
                        { label: 'Arasatu Maratua', path: '/paket/arasatu-maratua' }
                    ]
                }
            ]
        },
        {
            label: 'Layanan',
            children: [
                {
                    category: 'Transportasi',
                    items: [
                        { label: 'Sewa Speed Boat', path: '/layanan/speedboat' },
                        { label: 'Reguler Speed Boat', path: '/layanan/reguler-boat' },
                        { label: 'Sewa Mobil', path: '/layanan/mobil' }
                    ]
                },
                {
                    category: 'Akomodasi',
                    items: [
                        { label: 'Cottage & Penginapan', path: '/layanan/cottage' },
                        { label: 'Resort Island', path: '/layanan/resort' }
                    ]
                }
            ]
        },
        {
            label: 'Informasi',
            children: [
                {
                    category: 'Tentang',
                    items: [
                        { label: 'Tentang Kami', path: '/tentang' },
                        { label: 'Story & Blog', path: '/story' }
                    ]
                },
                {
                    category: 'Panduan',
                    items: [
                        { label: 'Explore Derawan', path: '/explore' },
                        { label: 'Rute Transportasi', path: '/rute' }
                    ]
                }
            ]
        }
    ];

    return (
        <>
            {/* Top Bar */}
            <div className="top-bar">
                <div className="container">
                    <div className="top-bar-content">
                        <div className="top-bar-item">
                            <FiMapPin />
                            <span>Tanjung Redeb, Berau, Kalimantan Timur</span>
                        </div>
                        <div className="top-bar-right">
                            <div className="top-bar-item">
                                <FiPhone />
                                <span>+62 812-3456-7890</span>
                            </div>
                            <div className="top-bar-item">
                                <FiMail />
                                <span>info@derawantour.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <div className="navbar-content">
                        {/* Logo */}
                        <Link to="/" className="navbar-logo">
                            <div className="logo-icon">
                                <svg viewBox="0 0 40 40" fill="none">
                                    <circle cx="20" cy="20" r="18" fill="url(#logoGradient)" />
                                    <path d="M10 22 Q15 18 20 22 Q25 26 30 22" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                                    <path d="M8 27 Q15 23 20 27 Q25 31 32 27" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
                                    <circle cx="20" cy="14" r="4" fill="white" />
                                    <defs>
                                        <linearGradient id="logoGradient" x1="0" y1="0" x2="40" y2="40">
                                            <stop offset="0%" stopColor="#0EA5E9" />
                                            <stop offset="100%" stopColor="#14B8A6" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <div className="logo-text">
                                <span className="logo-name">Derawan</span>
                                <span className="logo-tagline">Tour & Travel</span>
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="navbar-menu">
                            {menuItems.map((item, index) => (
                                <div
                                    key={index}
                                    className="nav-item has-dropdown"
                                    onMouseEnter={() => setActiveDropdown(index)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <button className="nav-link">
                                        {item.label}
                                        <FiChevronDown className={`chevron ${activeDropdown === index ? 'active' : ''}`} />
                                    </button>
                                    <div className={`mega-menu ${activeDropdown === index ? 'active' : ''}`}>
                                        <div className="mega-menu-content">
                                            {item.children.map((category, catIndex) => (
                                                <div key={catIndex} className="mega-menu-column">
                                                    <h4 className="mega-menu-title">{category.category}</h4>
                                                    <ul className="mega-menu-list">
                                                        {category.items.map((subItem, subIndex) => (
                                                            <li key={subIndex}>
                                                                <Link to={subItem.path}>{subItem.label}</Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <Link to="/reservasi" className="nav-link">Reservasi</Link>
                        </div>

                        {/* CTA Button */}
                        <Link to="/reservasi" className="navbar-cta btn btn-primary">
                            Booking Sekarang
                        </Link>

                        {/* Mobile Toggle */}
                        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
                            {isOpen ? <FiX /> : <FiMenu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
                    <div className="mobile-menu-content">
                        {menuItems.map((item, index) => (
                            <div key={index} className="mobile-nav-item">
                                <button
                                    className="mobile-nav-link"
                                    onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                                >
                                    {item.label}
                                    <FiChevronDown className={`chevron ${activeDropdown === index ? 'active' : ''}`} />
                                </button>
                                <div className={`mobile-dropdown ${activeDropdown === index ? 'active' : ''}`}>
                                    {item.children.map((category, catIndex) => (
                                        <div key={catIndex} className="mobile-category">
                                            <span className="mobile-category-title">{category.category}</span>
                                            {category.items.map((subItem, subIndex) => (
                                                <Link key={subIndex} to={subItem.path} className="mobile-sub-link">
                                                    {subItem.label}
                                                </Link>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <Link to="/reservasi" className="mobile-nav-link">Reservasi</Link>
                        <Link to="/reservasi" className="btn btn-primary mobile-cta">
                            Booking Sekarang
                        </Link>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
