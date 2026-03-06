import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import TickerBanner from '../../components/TickerBanner/TickerBanner';
import StatsCounter from '../../components/StatsCounter/StatsCounter';
import ProcessTimeline from '../../components/ProcessTimeline/ProcessTimeline';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import productsData from '../../data/products.json';
import servicesData from '../../data/services.json';
import './Home.css';

const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Get 4 featured products (one from each of 4 categories, matching JSON exactly)
    const featuredProducts = [
        productsData.products.find(p => p.category === 'API'),
        productsData.products.find(p => p.category === 'Intermediate'),
        productsData.products.find(p => p.category === 'Excipients'),
        productsData.products.find(p => p.category === 'Lab Chemicals & Reagents')
    ].filter(Boolean);

    return (
        <motion.main
            initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="home"
        >
            <Hero />
            <TickerBanner />

            {/* Product Categories Section */}
            <section className="section bg-secondary bg-glow-wrapper">
                <div className="bg-glow-blob-1"></div>
                <div className="bg-glow-blob-2"></div>
                <div className="container relative z-10">
                    <motion.div
                        className="text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="section-label">Comprehensive Support</span>
                        <h2 className="section-title">
                            Pharmaceutical & Process <span>Support Materials</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
                            Delivering high-quality pharmaceutical materials and consulting to support research, development, and commercial manufacturing worldwide.
                        </p>
                    </motion.div>

                    <div className="home__categories">
                        {featuredProducts.map((product, i) => (
                            <ProductCard key={product.id} product={product} delay={i * 100} />
                        ))}
                    </div>

                    <div className="text-center mt-auto" style={{ paddingTop: '3rem' }}>
                        <Link to="/products" className="btn btn-primary">
                            View All 100+ Products →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Founder Highlight */}
            <section className="section bg-glow-wrapper">
                <div className="bg-glow-blob-2" style={{ opacity: 0.08, top: '20%', left: '30%', width: '900px' }}></div>
                <div className="container relative z-10">
                    <motion.div
                        className="home__founder"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="home__founder-img">
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80&auto=format&fit=crop"
                                alt="Dr. Rajendra Chavda"
                                loading="lazy"
                            />
                            <div className="home__founder-pattern" />
                        </div>
                        <div className="home__founder-content">
                            <span className="section-label">Founder Highlight</span>
                            <h2 className="section-title">Dr. Rajendra Chavda</h2>
                            <p className="home__founder-role">Ph.D. in Synthetic Organic Chemistry</p>
                            <p className="home__founder-quote">
                                "With over 25 years of experience in pharmaceutical development, scale-up, and strategy, I am committed to assuring quality and reliability in every supply chain we manage."
                            </p>
                            <div className="home__founder-actions">
                                <a href="tel:+917043112818" className="btn btn-outline">Call Now</a>
                                <Link to="/contact" className="btn btn-primary">Contact Us ↗</Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="section bg-secondary">
                <div className="container">
                    <motion.div
                        className="text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="section-label">Our Expertise</span>
                        <h2 className="section-title">
                            Consulting Services That <span>Remove Uncertainties</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
                            Strategic guidance from formulation logic and regulatory pathways to global supply chain optimization.
                        </p>
                    </motion.div>

                    <div className="home__services-grid">
                        {servicesData.slice(0, 4).map((service, i) => (
                            <ServiceCard key={service.id} service={service} index={i} />
                        ))}
                    </div>

                    <div className="text-center mt-auto" style={{ paddingTop: '3rem' }}>
                        <Link to="/services" className="btn btn-outline" style={{ background: 'white' }}>
                            Explore All Services
                        </Link>
                    </div>
                </div>
            </section>

            <StatsCounter />
            <ProcessTimeline />

        </motion.main >
    );
};

export default Home;
