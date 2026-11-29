import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll and slightly intensify glass frost
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  // Transparent frosted glass pill styles
  const pillStyle = `backdrop-blur-xl backdrop-saturate-150 border rounded-full transition-all duration-300 pointer-events-auto ${
    isScrolled
      ? "bg-white/[0.08] border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(0,0,0,0.35)]"
      : "bg-white/[0.04] border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.25)]"
  }`;

  return (
    <nav className="fixed top-5 left-0 w-full z-50 px-[6vw] md:px-[7vw] lg:px-[12vw] pointer-events-none">
      <div className="text-white flex justify-between items-center gap-4">
        {/* Part 1: Logo Pill */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`${pillStyle} px-5 py-2.5 text-lg font-semibold cursor-pointer hover:bg-white/[0.1] hover:border-white/25`}
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Pankaj</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Baria</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Part 2: Desktop Navlinks Pill */}
        <ul
          className={`${pillStyle} hidden md:flex items-center space-x-7 px-7 py-2.5 text-sm lg:text-base text-gray-200`}
        >
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer transition-colors duration-200 hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec] font-medium" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Part 3: Social Icons Pill */}
        <div
          className={`${pillStyle} hidden md:flex items-center space-x-4 px-5 py-2.5`}
        >
          <a
            href="https://github.com/pankajbaria712"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 hover:text-[#8245ec] transition-colors duration-200"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/pankaj-baria-619253274/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 hover:text-[#8245ec] transition-colors duration-200"
          >
            <FaLinkedin size={22} />
          </a>
        </div>

        {/* Mobile Menu Toggle Pill */}
        <div className={`${pillStyle} md:hidden p-2.5 flex items-center justify-center`}>
          {isOpen ? (
            <FiX
              className="text-2xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-2xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="pointer-events-auto mt-3 mx-auto w-[92%] bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 border border-white/15 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.4)] md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-5 text-gray-200">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-white ${
                  activeSection === item.id ? "text-[#8245ec] font-medium" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
            <div className="flex space-x-5 pt-2 border-t border-white/15 w-1/2 justify-center">
              <a
                href="https://github.com/pankajbaria712"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-[#8245ec]"
              >
                <FaGithub size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/pankaj-baria-619253274/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-[#8245ec]"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;