import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer
      className={`border-t backdrop-blur-md py-6 text-center text-sm transition-colors duration-300 ${
        isDark
          ? "border-slate-700 bg-slate-900/60 text-gray-400"
          : "border-gray-200 bg-white/60 text-gray-500"
      }`}
    >
      <p>© {new Date().getFullYear()} CodePulse. All rights reserved.</p>
      <p>
        Made with ❤️ by{" "}
        <a href="https://www.linkedin.com/in/dipanjan-halder-champahati/" target="_blank" className="hover:text-blue-500">
          Dipanjan Halder
        </a> & <a className="hover:text-blue-500" target="_blank" href="https://www.linkedin.com/in/sudip-madhu2005/">Sudip Madhu</a>
      </p>
    </footer>
  );
}

