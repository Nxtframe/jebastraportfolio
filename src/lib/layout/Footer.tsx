import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#8b0000] text-[#ffd700] py-6 px-6 border-t-4 border-[#ffd700] shadow-[0_-4px_8px_rgba(0,0,0,0.3)]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-lg font-bold font-serif mb-2">МИНИСТЕРСТВО ПРАВДЫ</p>
            <p className="text-sm font-sans">&copy; {new Date().getFullYear()} Все права защищены</p>
          </div>
          
          <div className="border-t-2 border-[#ffd700] w-16 my-4 md:hidden"></div>
          
          <ul className="flex space-x-6">
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200 flex items-center group"
              >
                <span className="mr-2 group-hover:scale-110 transition-transform duration-200">☭</span>
                <span className="border-b border-transparent hover:border-[#ffd700] pb-1">Твиттер</span>
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200 flex items-center group"
              >
                <span className="mr-2 group-hover:scale-110 transition-transform duration-200">☭</span>
                <span className="border-b border-transparent hover:border-[#ffd700] pb-1">Линкедин</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200 flex items-center group"
              >
                <span className="mr-2 group-hover:scale-110 transition-transform duration-200">☭</span>
                <span className="border-b border-transparent hover:border-[#ffd700] pb-1">Гитхаб</span>
              </a>
            </li>
          </ul>
        </div>
        
        <div className="mt-6 pt-4 border-t border-[#660000] text-center">
          <p className="text-xs text-[#ffd700]/80">
            Слава Труду! Слава Родине! Слава Коммунистической партии!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;