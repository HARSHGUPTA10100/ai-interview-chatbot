import { Github, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        {/* Footer Text Section */}
        <div className="flex items-center text-sm">
          <span>Developed by Harsh Gupta</span>
        </div>

        {/* Contact & Social Links Section */}
        <div className="flex items-center space-x-6">
          {/* GitHub Link */}
          <a
            href="https://github.com/HARSHGUPTA10100"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {/* Contact Number */}
          <a
            href="tel:+919137455824"
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
            aria-label="Contact Number"
          >
            <Phone size={20} />
            <span className="hidden sm:inline">+91 9137455824</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
