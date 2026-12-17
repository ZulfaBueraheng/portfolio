import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-white bg-band dark:border-t dark:border-white/10">
      <div className="max-w-6xl mx-auto text-sm sm:text-base px-4 py-2">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-white">
            © {currentYear} Zulfa Bueraheng. All rights reserved.
          </div>
          <div className="flex items-center space-x-2 text-white">
            <span>Made with</span>
            <Heart
              aria-label="love"
              className="w-4 h-4 fill-secondary text-secondary"
            />
            <span>in Thailand</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
