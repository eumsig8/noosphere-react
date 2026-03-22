'use client';
import React, { useState } from 'react';
import Button from '../ui/Button';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-global-1 px-4 sm:px-6 lg:px-8 py-4">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex justify-between items-start">
          {/* Logo */}
          <div className="flex-shrink-0 self-center">
            <img 
              src="/images/img_header_logo.png" 
              alt="Noosphere Engineering School Logo"
              className="w-[120px] h-[55px] sm:w-[150px] sm:h-[68px] lg:w-[170px] lg:h-[78px]"
            />
          </div>

          {/* Hamburger Menu Icon (Mobile only) */}
          <button 
            className="block lg:hidden p-3 text-global-2" 
            aria-label="Open menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop Navigation */}
          <nav className={`${menuOpen ? 'block' : 'hidden'} lg:block absolute lg:relative top-full lg:top-auto left-0 lg:left-auto w-full lg:w-auto bg-global-1 lg:bg-transparent z-50 lg:z-auto`}>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between w-full lg:w-auto px-4 lg:px-0 py-4 lg:py-0 gap-4 lg:gap-8">
              {/* Main Navigation */}
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start lg:items-center">
                <a href="#goals" className="text-base lg:text-xl font-normal text-global-2 hover:text-global-1 transition-colors">
                  Цілі
                </a>
                <a href="#projects" className="text-base lg:text-xl font-normal text-global-2 hover:text-global-1 transition-colors">
                  Проєкти
                </a>
                <a href="#team" className="text-base lg:text-xl font-normal text-global-2 hover:text-global-1 transition-colors">
                  Команда
                </a>
                <a href="#news" className="text-base lg:text-xl font-normal text-global-2 hover:text-global-1 transition-colors">
                  Новини
                </a>
                <a href="#contacts" className="text-base lg:text-xl font-normal text-global-2 hover:text-global-1 transition-colors">
                  Контакти
                </a>
              </div>

              {/* Join Button and Language Toggle */}
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6 mt-4 lg:mt-0">
                <Button
                  variant="primary"
                  className="text-sm lg:text-lg font-bold px-2 lg:px-5 py-1 lg:py-1"
                  rightImage={{
                    src: "/images/img_arrowdown.svg",
                    width: 12,
                    height: 30
                  }}
                >
                  Приєднатися
                </Button>
                
                <span className="text-sm lg:text-base font-normal text-global-2">
                  ua/en
                </span>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;