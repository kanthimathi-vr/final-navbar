import React from "react";

export default function Navbar({ activeLink, setActiveLink }) {
  const links = [
    { id: "kanthimathi", label: "KANTHIMATHI" }, // New home link
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="bg-black bg-opacity-40 p-4 sticky top-0 z-50">
      <ul className="flex space-x-8 justify-center">
        {links.map(({ id, label }) => (
          <li
            key={id}
            onClick={() => setActiveLink(id === "kanthimathi" ? "home" : id)}
            className={`cursor-pointer font-semibold text-lg transition-colors duration-300 ${
              (id === "kanthimathi" ? activeLink === "home" : activeLink === id)
                ? "text-yellow-400 underline"
                : "text-white hover:text-yellow-300"
            }`}
          >
            {label}
          </li>
        ))}
      </ul>
    </nav>
  );
}
