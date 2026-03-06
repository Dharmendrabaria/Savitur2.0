import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import './Hero.css';

const images = [
    "https://images.unsplash.com/photo-1587854230147-8197553bb867?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1579165466541-74e214958042?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1532187875605-1e422204098e?auto=format&fit=crop&q=80&w=2000"
];

const Hero = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="hero">
            <div className="hero__slider">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="hero__slide"
                        style={{ backgroundImage: `url(${images[index]})` }}
                    />
                </AnimatePresence>
                <div className="hero__overlay" />

                {/* Creative Ambient Animations */}
                <div className="hero__tech-ring hero__tech-ring--1" />
                <div className="hero__tech-ring hero__tech-ring--2" />
            </div>

            <div className="container hero__container">
                <div className="hero__content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        <span className="hero__label">Trusted Pharmaceutical Partner</span>
                        <h1 className="hero__title">
                            Pioneering Progress in <br />
                            <span>Pharmaceutical Excellence</span>
                        </h1>
                        <p className="hero__subtitle">
                            Bridging the gap between global needs and high-quality pharmaceutical ingredients through scientific expertise and reliable supply chains.
                        </p>
                        <div className="hero__actions">
                            <Link to="/products" className="btn btn-primary btn-lg">
                                Explore Products <FiArrowRight />
                            </Link>
                            <Link to="/contact" className="btn btn-secondary btn-lg">
                                Get Consultation
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Floating 3D Cards */}
                <div className="hero__floating-cards">
                    <motion.div
                        className="hero__card hero__card--1"
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="hero__card-icon">🧪</div>
                        <div>
                            <h4>100% Quality</h4>
                            <p>WHO-GMP Certified</p>
                        </div>
                    </motion.div>
                    <motion.div
                        className="hero__card hero__card--2"
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    >
                        <div className="hero__card-icon">🌍</div>
                        <div>
                            <h4>Global Reach</h4>
                            <p>Exporting to 20+ Countries</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
