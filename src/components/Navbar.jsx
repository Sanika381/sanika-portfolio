
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            className="navbar"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
        >
            <a href="#home" className="nav-logo" data-scroll-to data-scroll-to-duration="1.3">
                SANIKA<span>®</span>
            </a>

            <div className="nav-links">
                <a href="#about" data-scroll-to data-scroll-to-duration="1.3">ABOUT</a>
                <a href="#experience" data-scroll-to data-scroll-to-duration="1.3">EXPERIENCE</a>
                <a href="#projects" data-scroll-to data-scroll-to-duration="1.35">PROJECTS</a>
                <a href="#contact" data-scroll-to data-scroll-to-duration="1.4">CONTACT</a>
            </div>

            <a
                href="#contact"
                className="nav-availability"
                data-scroll-to
                data-scroll-to-duration="1.4"
            >
                LET'S TALK ↗
            </a>
        </motion.nav>
    );
}
