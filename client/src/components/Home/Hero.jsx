import React from "react";
import { Link } from "react-router-dom";
import Button from "../common/ui/Button";
import FileStackIllustration from "./FileStackIllustration";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full min-h-[calc(100vh-64px)] bg-[var(--bg)]"
    >
      <div className="w-full min-h-[calc(100vh-64px)] px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="flex flex-col gap-6 text-center md:text-left order-2 md:order-1">

            <span className="font-[var(--font-mono)] text-xs tracking-[0.15em] uppercase text-[var(--primary)]">
              Student File Management
            </span>

            <h1 className="font-[var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-[var(--text)]">
              Your Academic Files.
              <br />
              Organized in One Place.
            </h1>

            <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl mx-auto md:mx-0 leading-relaxed">
              StudentVault helps students securely store, organize and manage
              notes, documents, resumes, certificates and project files in one
              simple workspace.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
              <Link to="/register">
                <Button variant="primary" size="lg" fullWidth>
                  Get Started
                </Button>
              </Link>

              <Link to="/login">
                <Button variant="outline" size="lg" fullWidth>
                  Login
                </Button>
              </Link>
            </div>

          </div>

          {/* Right Illustration */}
          <div className="order-1 md:order-2 w-full">
            <FileStackIllustration />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;