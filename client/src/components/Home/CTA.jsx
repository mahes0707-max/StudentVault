import React from "react";
import { Link } from "react-router-dom";
import Button from "../common/ui/Button";

const CTA = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-6 py-14 sm:py-16 text-center flex flex-col items-center gap-4">
        <h2 className="font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[var(--text)]">
          Keep your academic life organized.
        </h2>
        <p className="text-[var(--muted)] text-base max-w-md">
          Create your StudentVault and keep your important files in one
          place.
        </p>
        <Link to="/register" className="pt-2">
          <Button variant="primary" size="lg">
            Get Started
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CTA;
