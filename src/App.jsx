
import { useCallback, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import AgePreloader from "./components/AgePreloader";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Experience from "./sections/Experience";
import About from "./sections/About";
import Skills from "./sections/Skills";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  const handleComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <AgePreloader onComplete={handleComplete} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.main
          className="portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Navbar />
          <Hero />
          <Experience />
          <About />
          <Skills />
        </motion.main>
      )}
    </>
  );
}

export default App;
