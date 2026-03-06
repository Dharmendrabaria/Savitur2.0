import { Link } from 'react-router-dom';
import { FiLinkedin, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__top">
                <div className="container footer__grid">
                    {/* Brand Column */}
                    <div className="footer__col footer__col--brand">
                        <Link to="/" className="footer__logo">
                            <div className="footer__logo-icon">
                                <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                                    <circle cx="16" cy="16" r="14" fill="#f97316" />
                                    <path d="M10 16h12M16 10v12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                                    <circle cx="16" cy="16" r="4" fill="white" opacity="0.3" />
                                </svg>
                            </div>
                            <div>
                                <div className="footer__logo-name">Savitur</div>
                                <div className="footer__logo-sub">Life Science</div>
                            </div>
                        </Link>
                        <p className="footer__tagline">
                            Pioneering Progress in Pharmaceutical Excellence. Trusted partner for APIs, intermediates, and consulting worldwide.
                        </p>
                        <div className="footer__socials">
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn">
                                <FiLinkedin size={18} />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Instagram">
                                <FiInstagram size={18} />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Twitter">
                                <FiTwitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Quick Links</h4>
                        <ul className="footer__links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Product Types */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Product Types</h4>
                        <ul className="footer__links">
                            <li><Link to="/products?category=Intermediate">Intermediates</Link></li>
                            <li><Link to="/products?category=API">APIs</Link></li>
                            <li><Link to="/products?category=Lab Chemicals & Reagents">Lab Chemicals & Reagents</Link></li>
                            <li><Link to="/products?category=Excipients">Excipients</Link></li>
                            <li><Link to="/products?category=Finished Formulation">Finished Formulations</Link></li>
                        </ul>
                    </div>

                    {/* Office Address */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Office Address</h4>
                        <ul className="footer__contact-list">
                            <li>
                                <FiMapPin className="footer__contact-icon" />
                                <span>Sr No. 97, Plot No. 1, Taluka: Jashnsar, Behind Shauq Multiflex Pvt. Ltd., Village: Janesk, Paddhari, Rajkot, Gujarat, India – 363110</span>
                            </li>
                            <li>
                                <FiPhone className="footer__contact-icon" />
                                <a href="tel:+917043112818">+91 70431 12818</a>
                            </li>
                            <li>
                                <FiMail className="footer__contact-icon" />
                                <a href="mailto:info@saviturlifescience.com">info@saviturlifescience.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Contact Info</h4>
                        <ul className="footer__contact-list">
                            <li>
                                <FiMail className="footer__contact-icon" />
                                <a href="mailto:info@saviturlifescience.com">info@saviturlifescience.com</a>
                            </li>
                            <li>
                                <FiPhone className="footer__contact-icon" />
                                <a href="tel:+917043112818">+91 70431 12818</a>
                            </li>
                        </ul>
                        <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: '1.25rem' }}>
                            Get In Touch →
                        </Link>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container footer__bottom-inner">
                    <p>Copyright © {year} All rights reserved by Savitur LifeScience</p>
                    <p className="footer__bottom-right">
                        Made with ♥ in India
                    </p>
                </div>
            </div>

            {/* Large watermark */}
            <div className="footer__watermark" aria-hidden="true">
                Savitur Life Science
            </div>
        </footer>
    );
};

export default Footer;
