import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
// 1
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
// 2
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 0) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);
// 3
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed z-100 sm:bottom-5 sm:right-5 bottom-3 right-3 rounded-full sm:px-3 sm:py-1 py-1 px-1.5 shadow-lg transition 
        ${visible ? "opacity-100" : "opacity-0 pointer-events-none"} 
        bg-link text-white hover:bg-toggle`}
    >
      <span className="text-2xl cursor-pointer font-bold">↑</span>
    </button>
  );
}
