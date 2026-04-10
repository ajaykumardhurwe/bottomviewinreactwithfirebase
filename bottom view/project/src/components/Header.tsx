import { User, Mail, Github, Linkedin } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
          <User className="text-white" size={24} />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Ajay Dhurwe</h1>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="mailto:contact@ajaydhurwe.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-blue-600 transition-colors"
          aria-label="Email"
        >
          <Mail size={24} />
        </a>
        <a
          href="https://github.com/ajaydhurwe"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="GitHub"
        >
          <Github size={24} />
        </a>
        <a
          href="https://linkedin.com/in/ajaydhurwe"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-blue-700 transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
      </div>
    </header>
  );
};

export default Header;
