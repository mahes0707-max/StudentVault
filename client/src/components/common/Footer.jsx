import React from "react";
import { GraduationCap } from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
const socialLinks = [
  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#1E1B4B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10">
        <div className="flex flex-col items-start md:flex-row md:items-center md:justify-between gap-6">
          {/* Logo + description */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#8B5CF6]">
                <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.2} />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                StudentVault
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Your smart companion for academic success.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-[#8B5CF6] transition-colors"
              >
                <Icon className="w-4 h-4 text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 mb-6 border-t border-white/10" />

        {/* Copyright */}
        <p className="text-center md:text-left text-sm text-[#94A3BA]">
          © 2026 StudentVault. All rights reserved.
        </p>
      </div>
    </footer>
  );
}