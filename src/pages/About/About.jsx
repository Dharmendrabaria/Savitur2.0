import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../../components/PageHero/PageHero';
import { FiCheckCircle } from 'react-icons/fi';
import './About.css';

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.main
            initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="about"
        >
            <PageHero
                title="About Savitur"
                breadcrumb={{ current: 'About Us' }}
            />

            <section className="section">
                <div className="container">
                    <motion.div
                        className="text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="section-label">About Our Business</span>
                        <h2 className="section-title">
                            Driven by Science. <span>Committed to Reliable Supply.</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
                            We are a pharmaceutical materials trading and consultancy company dedicated to supporting generic pharmaceutical manufacturers, API producers, and research-driven organizations.
                        </p>
                    </motion.div>

                    <div className="about__cards">
                        {/* Who We Are */}
                        <div className="card about__card" data-aos="fade-up" data-aos-delay="0">
                            <div className="about__card-icon">🏢</div>
                            <h3>Who We Are</h3>
                            <p>Savitur Life Science bridges the gap between high-quality pharmaceutical materials and strategic consultancy. From API sourcing to laboratory chemical procurement, we offer end-to-end support for manufacturers worldwide.</p>
                        </div>

                        {/* Mission */}
                        <div className="card about__card" data-aos="fade-up" data-aos-delay="100">
                            <div className="about__card-icon">🎯</div>
                            <h3>Our Mission</h3>
                            <p>To deliver high-quality pharmaceutical ingredients and expert guidance that strengthen supply chains, reduce risk, and enable sustainable growth for our partners in the global healthcare ecosystem.</p>
                        </div>

                        {/* Vision */}
                        <div className="card about__card" data-aos="fade-up" data-aos-delay="200">
                            <div className="about__card-icon">👁️</div>
                            <h3>Our Vision</h3>
                            <p>To become a trusted global partner in pharmaceutical sourcing and technical consultancy, recognized for integrity, scientific expertise, and predictable execution.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Differentiators */}
            <section className="section bg-secondary">
                <div className="container">
                    <div className="about__differences">
                        <div className="about__diff-content" data-aos="fade-right">
                            <span className="section-label">What Sets Us Apart</span>
                            <h2 className="section-title">We focus on long-term value, <span>not transactional supply.</span></h2>
                            <p>Our approach combines technical expertise with deep market knowledge. We don't just supply APIs; we understand the chemistry, regulatory requirements, and logistics behind them.</p>

                            <ul className="about__diff-list">
                                <li data-aos="fade-up" data-aos-delay="0">
                                    <FiCheckCircle className="about__diff-icon" />
                                    <div>
                                        <strong>Scientifically Guided Sourcing</strong>
                                        <p>Technically sound selection of materials based on DMF status, impurity profiling, and synthesis routes.</p>
                                    </div>
                                </li>
                                <li data-aos="fade-up" data-aos-delay="100">
                                    <FiCheckCircle className="about__diff-icon" />
                                    <div>
                                        <strong>Regulatory Conscious Approach</strong>
                                        <p>Stringent compliance with global standards including WHO-GMP, FDA, and EMA guidelines.</p>
                                    </div>
                                </li>
                                <li data-aos="fade-up" data-aos-delay="200">
                                    <FiCheckCircle className="about__diff-icon" />
                                    <div>
                                        <strong>Risk-Mitigated Execution</strong>
                                        <p>Securing dual/multi-source options and anticipating supply chain disruptions before they impact production.</p>
                                    </div>
                                </li>
                            </ul>

                            <Link to="/contact" className="btn btn-primary mt-4">Consult With Us</Link>
                        </div>
                        <div className="about__diff-img" data-aos="fade-left">
                            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&auto=format&fit=crop" alt="Scientist in lab" loading="lazy" />
                            <div className="about__diff-experience">
                                <span className="about__diff-exp-num">25+</span>
                                <span className="about__diff-exp-text">Years Leadership<br />Experience</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </motion.main>
    );
};

export default About;
