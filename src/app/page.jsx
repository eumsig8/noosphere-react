'use client';
import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
const HomePage = () => {
  return (
    <div className="w-full bg-[#2d2f33] font-montserrat">
      {/* Hero Section */}
      <div 
        className="w-full min-h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: "url('/images/img_dianavyshniakovaq7ug6g8zyeiunsplash_1.png')" }}
      >
        <div className="w-full bg-[#2d2f33] bg-opacity-80">
          <Header />
          {/* Hero Content */}
          <div className="w-full max-w-[1169px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-20 lg:pb-24">
            <div className="flex flex-col items-start gap-8 sm:gap-10 lg:gap-12">
              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight text-[#f5f5f5] max-w-4xl">
                Інтегруємо освіту та науку в бізнес
              </h1>
              {/* Subtitle */}
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal leading-relaxed text-[#f5f5f5] max-w-3xl">
                Підтримуємо студентів і молодих фахівців України у створенні інноваційних продуктів і стартапів
              </p>
              {/* CTA Button */}
              <Button
                variant="primary"
                size="lg"
                className="bg-[#e47a09] text-[#f5f5f5] hover:bg-orange-600 border-none shadow-[0px_5px_10px_#0000003f] text-xl sm:text-2xl lg:text-3xl font-medium px-3 py-1.5 sm:px-4 sm:py-2"
              >
                Подати заявку
              </Button>
            </div>
            {/* Social Media Icons */}
            <div className="flex flex-row gap-2 items-center justify-end mt-16 sm:mt-20 lg:mt-24 bg-[#121519] p-4 sm:p-5 lg:p-6 rounded w-fit ml-auto">
              <img 
                src="/images/img_youtube_orange_1.svg" 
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
                src="/images/img_telegram_orange.png" 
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
      </div>
      {/* Who We Are Section */}
      <div className="w-full bg-[#2d2f33] py-16 sm:py-20 lg:py-24">
        <div className="w-full max-w-[1169px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16">
            {/* Left Content */}
            <div className="flex flex-col gap-8 sm:gap-10 lg:gap-12 w-full lg:w-3/5">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09] shadow-[0px_5px_10px_#0000003f]">
                ХТО МИ
              </h2>
              <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
                <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5]">
                  Noosphere Engineering School Dnipro – це мережа науково-технічних лабораторій на базі закладів вищої освіти, відкритих та обладнаних громадською організацією «Асоціація Noosphere».
                </p>
                <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5]">
                  Ми заохочуємо і підтримуємо проєктну діяльність студентів. Наші учасники набувають важливих навичок командної роботи, креативного мислення, ефективного планування задля втілення задуманих ідей у життя.
                </p>
              </div>
              <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5]">
                В осередках Noosphere Engineering School Dnipro майбутні інженери, науковці та підприємці України отримують практичний досвід створення інноваційних проєктів і стартапів.
              </p>
            </div>
            {/* Right Statistics */}
            <div className="flex flex-col gap-8 sm:gap-10 lg:gap-12 w-full lg:w-2/5 lg:mt-24">
              {/* 60+ Projects */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09]">
                  60+
                </h3>
                <div className="flex justify-between items-start">
                  <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                    Проектів
                  </p>
                  <img 
                    src="/images/img_about_line_top_1.svg" 
                    alt=""
                    className="w-[120px] sm:w-[150px] lg:w-[176px] h-[18px] sm:h-[20px] lg:h-[22px] self-end"
                  />
                </div>
              </div>
              {/* 300+ Participants */}
              <div className="flex flex-col gap-2 sm:gap-3">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09]">
                  300+
                </h3>
                <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                  Учасників
                </p>
              </div>
              {/* 20+ Technical Experts */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col gap-3 sm:gap-4">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09]">
                    20+
                  </h3>
                  <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                    Технічних експертів
                  </p>
                </div>
                <img 
                  src="/images/img_about_line_top_2.svg" 
                  alt=""
                  className="w-[18px] sm:w-[20px] lg:w-[22px] h-[120px] sm:h-[150px] lg:h-[176px] self-end"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* What We Offer Section */}
      <div 
        className="w-full bg-cover bg-center bg-no-repeat py-12 sm:py-16 lg:py-20"
        style={{ backgroundImage: "url('/images/img_homefon_1.png')" }}
      >
        <div className="w-full bg-[#2d2f33] bg-opacity-90 py-12 sm:py-16 lg:py-20">
          <div className="w-full max-w-[1169px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-10 sm:gap-12 lg:gap-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09] shadow-[0px_5px_10px_#0000003f]">
                МИ ПРОПОНУЄМО
              </h2>
              <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5] max-w-4xl">
                В рамках реалізації авторських проєктів студентів, молодих вчених, інженерів і підприємців України ми безкоштовно надаємо:
              </p>
              {/* Services List */}
              <div className="flex flex-col gap-8 sm:gap-9 lg:gap-10">
                {/* Mentorship Support */}
                <div className="flex flex-row gap-6 sm:gap-8 lg:gap-12 items-center">
                  <img 
                    src="/images/img_noun_education_1.svg" 
                    alt="Education"
                    className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0"
                  />
                  <p className="text-xl sm:text-2xl md:text-3xl font-normal leading-tight text-[#f5f5f5]">
                    Підтримку менторів і технічних експертів
                  </p>
                </div>
                {/* Laboratory Access */}
                <div className="flex flex-row gap-6 sm:gap-8 lg:gap-10 items-center">
                  <img 
                    src="/images/img_icon3_1.svg" 
                    alt="Laboratory"
                    className="w-10 h-11 sm:w-12 sm:h-14 flex-shrink-0"
                  />
                  <p className="text-xl sm:text-2xl md:text-3xl font-normal leading-tight text-[#f5f5f5]">
                    Комфортні науково-технічні лабораторії
                  </p>
                </div>
                {/* Grant Assistance */}
                <div className="flex flex-row gap-6 sm:gap-8 lg:gap-13 items-center">
                  <img 
                    src="/images/img_icon4_2.svg" 
                    alt="Grant"
                    className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0"
                  />
                  <p className="text-xl sm:text-2xl md:text-3xl font-normal leading-tight text-[#f5f5f5]">
                    Допомогу у формуванні грантових заявок
                  </p>
                </div>
                {/* Equipment */}
                <div className="flex flex-row gap-6 sm:gap-8 lg:gap-11 items-start">
                  <img 
                    src="/images/img_icon1_1.svg" 
                    alt="Equipment"
                    className="w-10 h-8 sm:w-12 sm:h-10 flex-shrink-0 mt-1"
                  />
                  <p className="text-xl sm:text-2xl md:text-3xl font-normal leading-tight text-[#f5f5f5]">
                    Обладнання для створення прототипів або mvp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* What You Can Do Section */}
      <div className="w-full bg-[#2d2f33] py-16 sm:py-20 lg:py-32">
        <div className="w-full max-w-[1169px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 sm:gap-12 lg:gap-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09] shadow-[0px_5px_10px_#0000003f]">
              ВИ ЗМОЖЕТЕ
            </h2>
            <div className="relative">
              {/* Opportunities List */}
              <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
                {/* Realize Your Idea */}
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-12 items-start">
                  <img 
                    src="/images/img_union_1_1.svg" 
                    alt="Idea"
                    className="w-14 h-16 sm:w-16 sm:h-18 lg:w-[70px] lg:h-[76px] flex-shrink-0"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                        Реалізувати свою ідею
                      </h3>
                      <div className="hidden sm:block w-full max-w-md h-[1px] bg-[#e47a09]"></div>
                    </div>
                    <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5]">
                      Заснувати власний startup
                    </p>
                  </div>
                </div>
                {/* Vertical Line */}
                <div className="hidden lg:block absolute left-[35px] top-20 w-[2px] h-[400px] bg-[#e47a09]"></div>
                {/* Join Project Team */}
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-10 items-start">
                  <img 
                    src="/images/img_union_2_1.svg" 
                    alt="Team"
                    className="w-14 h-16 sm:w-16 sm:h-18 lg:w-[70px] lg:h-[76px] flex-shrink-0"
                  />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                      Приєднатися до команди проєкту
                    </h3>
                    <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5] max-w-3xl">
                      Отримати практичний досвід і брати участь у створенні інноваційних продуктів світового рівня
                    </p>
                  </div>
                  <div className="hidden lg:block w-[200px] h-[2px] bg-[#e47a09] mt-6"></div>
                </div>
                {/* Become a Mentor */}
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                  <img 
                    src="/images/img_union_3_1.svg" 
                    alt="Mentor"
                    className="w-14 h-16 sm:w-16 sm:h-18 lg:w-[70px] lg:h-[76px] flex-shrink-0"
                  />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                      Стати ментором проєкту
                    </h3>
                    <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5] max-w-2xl">
                      Ділитися експертизою з молодими талановитими людьми та долучитися до розвитку інноваційного середовища України
                    </p>
                  </div>
                </div>
                {/* Open Laboratory */}
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                  <img 
                    src="/images/img_union_4_1.svg" 
                    alt="Laboratory"
                    className="w-14 h-16 sm:w-16 sm:h-18 lg:w-[70px] lg:h-[76px] flex-shrink-0"
                  />
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5] max-w-2xl">
                        Відкрити лабораторію на базі закладу вищої освіти
                      </h3>
                      <div className="hidden lg:block w-[150px] h-[2px] bg-[#e47a09] mt-6"></div>
                    </div>
                    <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5] max-w-3xl">
                      Чудова можливість для поєднання теорії з практикою, розвитку наукового потенціалу студентів і реалізації інноваційних проєктів
                    </p>
                  </div>
                </div>
              </div>
              {/* CTA Button */}
              <div className="flex justify-end mt-12 sm:mt-16 lg:mt-20">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-[#e47a09] text-[#f5f5f5] hover:bg-orange-600 border-none shadow-[0px_5px_10px_#0000003f] text-xl sm:text-2xl lg:text-3xl font-medium px-3 py-1.5 sm:px-4 sm:py-2"
                >
                  Подати заявку
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Partners Section */}
      <div className="w-full bg-[#2d2f33] py-16 sm:py-20 lg:py-24">
        <div className="w-full max-w-[1169px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09] shadow-[0px_5px_10px_#0000003f] mb-12 sm:mb-16 lg:mb-20">
            НАМ ДОВІРЯЮТЬ
          </h2>
          {/* Partners Logos */}
          <div className="w-full bg-[#f5f5f5] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-8 sm:gap-12 lg:gap-16">
              <img 
                src="/images/img_a9623c7c412e8ed.png" 
                alt="FlightControl Propulsion"
                className="w-full sm:w-auto max-w-[300px] sm:max-w-[400px] lg:max-w-[500px] h-auto object-contain"
              />
              <img 
                src="/images/img_720426850b195bc.png" 
                alt="Partner Logo"
                className="w-[150px] sm:w-[180px] lg:w-[226px] h-[150px] sm:h-[180px] lg:h-[224px] object-contain"
              />
              <img 
                src="/images/img_6fade555b640aeb.png" 
                alt="IT Academy"
                className="w-[80px] sm:w-[100px] lg:w-[120px] h-[150px] sm:h-[180px] lg:h-[224px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Final CTA Section */}
      <div className="w-full bg-[#2d2f33] py-16 sm:py-20 lg:py-24">
        <div className="w-full max-w-[1169px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16">
            {/* Decorative Line */}
            <img 
              src="/images/img_about_line_bottom.png" 
              alt=""
              className="hidden lg:block w-[120px] h-[18px] mt-12"
            />
            {/* Content */}
            <div className="flex flex-col gap-10 sm:gap-12 lg:gap-16 w-full lg:flex-1">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#e47a09] shadow-[0px_5px_10px_#0000003f]">
                Мрієш реалізувати свій проєкт?
              </h2>
              <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
                <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-[#f5f5f5]">
                  Реєструйся та приєднуйся до однодумців, зацікавлених у проєктуванні, електротехніці, програмуванні, робототехніці та інших напрямках інженерії
                </p>
                <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#f5f5f5] max-w-4xl">
                  Ми підтримуємо комерційні стартапи, науково-дослідні та освітні проєкти, а також соціальні проєкти з інноваційною складовою.
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                className="bg-[#e47a09] text-[#f5f5f5] hover:bg-orange-600 border-none shadow-[0px_5px_10px_#0000003f] text-xl sm:text-2xl lg:text-3xl font-medium px-3 py-1.5 sm:px-4 sm:py-2 w-fit"
              >
                Подати заявку
              </Button>
            </div>
            {/* Decorative Lines */}
            <div className="hidden lg:flex flex-col gap-8 items-end">
              <img 
                src="/images/img_about_line_bottom_orange_700.svg" 
                alt=""
                className="w-[140px] h-[18px]"
              />
              <img 
                src="/images/img_about_line_bottom_orange_700_22x162.png" 
                alt=""
                className="w-[120px] h-[18px]"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
export default HomePage;