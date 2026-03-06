import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('mouseenter', handleMouseEnter);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        // Interactive elements detection
        const handleElementHover = () => setIsHovering(true);
        const handleElementLeave = () => setIsHovering(false);

        const setupInteractiveElements = () => {
            const interactiveElements = document.querySelectorAll(
                'a, button, input, select, textarea, .interactive'
            );

            interactiveElements.forEach((el) => {
                el.addEventListener('mouseenter', handleElementHover);
                el.addEventListener('mouseleave', handleElementLeave);
            });

            return () => {
                interactiveElements.forEach((el) => {
                    el.removeEventListener('mouseenter', handleElementHover);
                    el.removeEventListener('mouseleave', handleElementLeave);
                });
            };
        };

        // Setup initially and after a slight delay to ensure DOM is ready
        let cleanup = setupInteractiveElements();
        const timer = setTimeout(() => {
            cleanup();
            cleanup = setupInteractiveElements();
        }, 1000);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            window.removeEventListener('mouseenter', handleMouseEnter);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            clearTimeout(timer);
            if (cleanup) cleanup();
        };
    }, [isVisible]);

    // Don't render on touch devices
    if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

    return (
        <>
            {/* Inner Dot */}
            <motion.div
                className="cursor-dot"
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                    scale: isClicking ? 0.5 : (isHovering ? 0 : 1),
                    opacity: isVisible ? 1 : 0
                }}
                transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
            />

            {/* Outer Ring */}
            <motion.div
                className="cursor-ring"
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: isClicking ? 0.8 : (isHovering ? 1.5 : 1),
                    opacity: isVisible ? (isHovering ? 0.3 : 1) : 0,
                    borderColor: isHovering ? '#FF7A00' : 'rgba(31, 95, 139, 0.4)',
                    backgroundColor: isHovering ? 'rgba(255, 122, 0, 0.1)' : 'transparent'
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 28,
                    mass: 0.5
                }}
            />
        </>
    );
};

export default CustomCursor;
