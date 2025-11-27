import { FiGithub, FiTwitter, FiLinkedin, FiHeart, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-linear-to-br from-gray-50 to-gray-100 border-t border-gray-200">
      {/* Wave Decoration */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-purple-600 via-pink-600 to-blue-600"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col items-center justify-center gap-2">
          {/* Brand Section */}
          <div className="flex items-center gap-1.5 group">
            <div className="relative">
              <div className="w-7 h-7 bg-linear-to-br from-purple-600 via-pink-600 to-blue-600 rounded-lg flex items-center justify-center shadow-sm shadow-purple-500/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-purple-500/50 group-hover:rotate-3">
                <span className="text-white font-bold text-sm">LC</span>
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-green-400 rounded-full border border-white animate-pulse"></div>
            </div>
            <div>
              <span className="text-sm font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent block leading-tight">
                Local Community
              </span>
              <p className="text-[9px] text-gray-500 mt-0">
                Building stronger communities together
              </p>
            </div>
          </div>

          {/* Social Links & Scroll to Top */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1">
              <a
                href="https://github.com/TasteTheThunder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-white hover:bg-linear-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-sm shadow-sm border border-gray-200 hover:border-transparent"
              >
                <FiGithub className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com/that_iz_aditya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-white hover:bg-linear-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-sm shadow-sm border border-gray-200 hover:border-transparent"
              >
                <FiTwitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/aditya-raj3112/"
                className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-white hover:bg-linear-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-sm shadow-sm border border-gray-200 hover:border-transparent"
              >
                <FiLinkedin className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              className="w-7 h-7 bg-linear-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:shadow-sm shadow-sm hover:shadow-purple-500/50"
              aria-label="Scroll to top"
            >
              <FiArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-2.5 pt-2 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-1.5 text-[10px]">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-gray-500">
              <span>© {currentYear} Local Community.</span>
              <span className="hidden md:inline">All rights reserved.</span>
            </div>

            {/* Made with Love */}
            <div className="flex items-center gap-1 text-gray-500">
              <span>Made with</span>
              <FiHeart className="w-3 h-3 text-red-500 animate-pulse" />
              <span>by passionate developers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(147,51,234,0.1),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(236,72,153,0.1),transparent_50%)]"></div>
      </div>
    </footer>
  );
};

export default Footer;