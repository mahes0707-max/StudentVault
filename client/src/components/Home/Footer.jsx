import React from "react";
import { Link } from "react-router-dom";
import { FolderLock } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Home", href: "#home", isAnchor: true },
  { label: "Features", href: "#features", isAnchor: true },
  { label: "About", href: "#about", isAnchor: true },
  { label: "Login", href: "/login", isAnchor: false },
];

const Footer = () => {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-2">
          <div className="flex items-center gap-2">
            <FolderLock size={18} className="text-[var(--primary)]" />
            <span className="font-[var(--font-display)] font-bold text-[var(--text)]">
              Student<span className="text-[var(--primary)]">Vault</span>
            </span>
          </div>
          <p className="text-xs text-[var(--muted)]">
            Your academic files, organized.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) =>
            link.isAnchor ? (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>

      <div className="border-t border-[var(--border)] py-4 text-center">
        <p className="text-xs text-[var(--muted)]">
          © 2026 StudentVault. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
