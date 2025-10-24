import { Mic2, Menu } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  onLogoClick?: () => void;
  showNavigation?: boolean;
}

export function Header({ onLogoClick, showNavigation = true }: HeaderProps) {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          className="flex items-center gap-2 hover:opacity-80 transition"
          onClick={onLogoClick}
        >
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
            <Mic2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl">TranscriptPro</span>
        </button>
        
        {showNavigation && (
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">
              Fonctionnalités
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">
              Tarifs
            </a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition">
              À propos
            </a>
          </nav>
        )}
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden md:inline-flex">
            Connexion
          </Button>
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
            Commencer gratuitement
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
