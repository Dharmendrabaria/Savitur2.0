import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiChevronDown, FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const productCategories = [
    { label: 'Intermediates', path: '/products?category=Intermediate' },
    { label: 'APIs', path: '/products?category=API' },
    { label: 'Lab Chemicals & Reagents', path: '/products?category=Lab Chemicals & Reagents' },
    { label: 'Excipients', path: '/products?category=Excipients' },
    { label: 'Finished Formulations', path: '/products?category=Finished Formulation' },
];

const Navbar = ({ mobileOpen, setMobileOpen }) => {
    const [scrolled, setScrolled] = useState(false);
    const [productsOpen, setProductsOpen] = useState(false);
    const location = useLocation();
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setProductsOpen(false);
    }, [location, setMobileOpen]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setProductsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${mobileOpen ? 'navbar--open' : ''}`}>
                <div className="container navbar__inner">
                    {/* Logo */}
                    <Link to="/" className="navbar__logo">
                        <div className="navbar__logo-icon">
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                <circle cx="18" cy="18" r="16" fill="#FF7A00" />
                                <path d="M11 18h14M18 11v14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                                <circle cx="18" cy="18" r="5" fill="white" opacity="0.25" />
                            </svg>
                        </div>
                        <div className="navbar__logo-text">
                            <span className="navbar__logo-name">Savitur</span>
                            <span className="navbar__logo-sub">Life Science</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="navbar__desktop">
                        <ul className="navbar__links">
                            <li>
                                <NavLink to="/" end className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}>
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about" className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}>
                                    About Us
                                </NavLink>
                            </li>
                            <li className="navbar__dropdown-wrapper" ref={dropdownRef}>
                                <button
                                    className={`navbar__link navbar__link--btn ${location.pathname === '/products' || productsOpen ? 'navbar__link--active' : ''}`}
                                    onMouseEnter={() => setProductsOpen(true)}
                                    onClick={() => setProductsOpen(!productsOpen)}
                                    aria-expanded={productsOpen}
                                >
                                    Products <FiChevronDown className={`navbar__chevron ${productsOpen ? 'navbar__chevron--open' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {productsOpen && (
                                        <motion.div
                                            className="navbar__dropdown"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            transition={{ duration: 0.2 }}
                                            onMouseLeave={() => setProductsOpen(false)}
                                        >
                                            <Link to="/products" className="navbar__dropdown-item navbar__dropdown-item--all">
                                                🧬 All Products
                                            </Link>
                                            <div className="navbar__dropdown-divider" />
                                            {productCategories.map((cat) => (
                                                <Link key={cat.label} to={cat.path} className="navbar__dropdown-item">
                                                    {cat.label}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </li>
                            <li>
                                <NavLink to="/services" className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}>
                                    Services
                                </NavLink>
                            </li>
                        </ul>

                        <Link to="/contact" className="navbar__cta">
                            Contact Us <FiArrowUpRight className="navbar__cta-icon" />
                        </Link>
                    </div>

                    {/* Hamburger */}
                    <button
                        className={`navbar__hamburger ${mobileOpen ? 'is-active' : ''}`}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className="navbar__hamburger-box">
                            <span className="navbar__hamburger-line"></span>
                            <span className="navbar__hamburger-line"></span>
                            <span className="navbar__hamburger-line"></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Slide-in Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            className="navbar__mobile"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="navbar__mobile-inner">
                                <div className="navbar__mobile-links">
                                    {[
                                        { name: 'Home', path: '/' },
                                        { name: 'About Us', path: '/about' },
                                        { name: 'Products', path: '/products' },
                                        { name: 'Services', path: '/services' },
                                        { name: 'Contact', path: '/contact' }
                                    ].map((link, i) => (
                                        <motion.div
                                            key={link.name}
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.08 + i * 0.06 }}
                                        >
                                            <NavLink
                                                to={link.path}
                                                className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                                                onClick={() => setMobileOpen(false)}
                                            >
                                                {link.name}
                                            </NavLink>
                                        </motion.div>
                                    ))}
                                </div>

                                <motion.div
                                    className="navbar__mobile-cta"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.45 }}
                                >
                                    <Link to="/contact" className="btn btn-primary" onClick={() => setMobileOpen(false)}>
                                        Get In Touch <FiArrowUpRight />
                                    </Link>
                                </motion.div>

                                <motion.div
                                    className="navbar__mobile-footer"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <p>Savitur Life Science © 2025</p>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Backdrop */}
            {mobileOpen && (
                <div className="navbar__backdrop" onClick={() => setMobileOpen(false)} />
            )}
        </>
    );
};

export default Navbar;
