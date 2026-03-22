'use client';
import React from 'react';
import IconButton from '../ui/IconButton';

const Footer = () => {
  return (
    <footer className="w-full bg-global-2 border-t-2 border-global-3 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-12 lg:gap-16">
          {/* Main Footer Content */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12">
            {/* Logo and Brand Section */}
            <div className="flex flex-col items-start lg:items-end gap-2 w-full lg:w-auto">
              <img 
                src="/images/img_logo_footer_2.svg" 
                alt="Footer Logo"
                className="w-[140px] h-[46px] lg:w-[170px] lg:h-[56px]"
              />
              <p className="text-lg font-bold text-global-1 mt-1">
                DNIPRO
              </p>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 w-full lg:w-auto">
              {/* About Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-global-2">Про нас</h3>
                <ul className="flex flex-col gap-4">
                  <li><a href="#goals" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">Цілі</a></li>
                  <li><a href="#projects" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">Проєкти</a></li>
                  <li><a href="#team" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">Команда</a></li>
                </ul>
              </div>

              {/* Join Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-global-2">Приєднатися</h3>
                <div className="flex flex-col gap-4">
                  <p className="text-sm font-normal text-global-2">Реалізувати свою ідею</p>
                  <ul className="flex flex-col gap-4">
                    <li><a href="#join-project" className="text-sm font-normal text-global-2 hover:text-global-1 transition-colors">Приєднатися до проєкту</a></li>
                    <li><a href="#mentor" className="text-sm font-normal text-global-2 hover:text-global-1 transition-colors">Стати ментором</a></li>
                    <li><a href="#lab" className="text-sm font-normal text-global-2 hover:text-global-1 transition-colors">Відкрити лабораторію</a></li>
                  </ul>
                </div>
              </div>

              {/* News Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-global-2">Новини</h3>
                <ul className="flex flex-col gap-4">
                  <li><a href="#blog" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">Блог</a></li>
                  <li><a href="#events" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">Події</a></li>
                </ul>
              </div>
            </div>

            {/* Contact Section */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-start">
              <div className="flex flex-col gap-6">
                <h3 className="text-base font-semibold text-global-2">Контакти</h3>
                <div className="flex flex-col gap-4">
                  <a href="mailto:engineering@noosphere.com" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">
                    engineering@noosphere.com
                  </a>
                  <ul className="flex flex-col gap-4">
                    <li><a href="tel:+380687747220" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">+38 068 774 72 20</a></li>
                    <li><a href="https://t.me/NoosphereEngineering" className="text-base font-normal text-global-2 hover:text-global-1 transition-colors">t.me/NoosphereEngineering</a></li>
                  </ul>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="flex flex-row lg:flex-col gap-4 lg:gap-4">
                <img 
                  src="/images/img_youtube_orange_1_orange_700.svg" 
                  alt="YouTube"
                  className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
                />
                <IconButton
                  src="/images/img_fb_orange_1.svg"
                  fillStyleCss="background-color=#e47a09,"
                  padding="t=8px,r=8px,b=8px,l=8px"
                  size="sm"
                  alt="Facebook"
                />
                <img 
                  src="/images/img_telegram_orange_orange_700.png" 
                  alt="Telegram"
                  className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
                />
                <IconButton
                  src="/images/img_insta_orange_1.svg"
                  fillStyleCss="background-color=#e47a09,"
                  padding="t=4px,r=4px,b=4px,l=4px"
                  size="sm"
                  alt="Instagram"
                />
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-end items-center gap-4 lg:gap-8 pt-4 border-t border-gray-600">
            <p className="text-xs font-medium text-global-2 text-center sm:text-left">
              Term & conditions | Legal information
            </p>
            <p className="text-xs font-medium text-global-2 text-center sm:text-left">
              © 2025 "Асоціація Noosphere". Всі права захищені
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;