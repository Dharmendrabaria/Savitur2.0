import { motion } from 'framer-motion';
import './LoadingScreen.css';

const LoadingScreen = () => {
    return (
        <motion.div
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="loading-screen__content">
                <div className="loading-screen__visual">
                    <motion.div
                        className="loading-screen__pulse"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.1, 0.3]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <div className="loading-screen__logo">
                        <svg viewBox="0 0 100 100" className="loading-screen__svg">
                            <defs>
                                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="var(--color-primary)" />
                                    <stop offset="100%" stopColor="var(--color-accent)" />
                                </linearGradient>
                            </defs>
                            <circle cx="50" cy="50" r="45" fill="none" stroke="url(#logoGrad)" strokeWidth="2" strokeDasharray="283" strokeDashoffset="283">
                                <animate attributeName="stroke-dashoffset" from="283" to="0" dur="2s" fill="freeze" />
                            </circle>
                            <path d="M30 50 L45 65 L70 35" fill="none" stroke="url(#logoGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1s" delay="1s" fill="freeze" />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="loading-screen__text-wrap">
                    <motion.h2
                        className="loading-screen__title"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Savitur
                    </motion.h2>
                    <motion.p
                        className="loading-screen__subtitle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        LIFE SCIENCE
                    </motion.p>
                    <div className="loading-screen__progress-container">
                        <motion.div
                            className="loading-screen__progress-bar"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.8, ease: "easeInOut" }}
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
