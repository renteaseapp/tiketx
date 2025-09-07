import { Button } from "@/components/ui/button";
import { Calendar, Ticket, User, Menu, Search, Phone, Settings, Home } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero">
            <Ticket className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gradient">TicketThai</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-sm font-medium transition-smooth hover:text-primary"
          >
            <Home className="h-4 w-4" />
            <span>หน้าแรก</span>
          </Link>
          <Link 
            to="/events" 
            className="flex items-center space-x-2 text-sm font-medium transition-smooth hover:text-primary"
          >
            <Calendar className="h-4 w-4" />
            <span>อีเวนต์ทั้งหมด</span>
          </Link>
          <Link 
            to="/my-tickets" 
            className="flex items-center space-x-2 text-sm font-medium transition-smooth hover:text-primary"
          >
            <Ticket className="h-4 w-4" />
            <span>ตั๋วของฉัน</span>
          </Link>
          <Link 
            to="/contact" 
            className="flex items-center space-x-2 text-sm font-medium transition-smooth hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            <span>ติดต่อเรา</span>
          </Link>
          <Link 
            to="/admin" 
            className="flex items-center space-x-2 text-sm font-medium transition-smooth hover:text-primary"
          >
            <Settings className="h-4 w-4" />
            <span>Admin</span>
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center flex-1 max-w-sm mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="ค้นหาอีเวนต์..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  window.location.href = `/search?q=${encodeURIComponent(e.currentTarget.value)}`;
                }
              }}
            />
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/login">
              <User className="h-4 w-4 mr-2" />
              เข้าสู่ระบบ
            </Link>
          </Button>
          <Button variant="thai" size="sm" asChild>
            <Link to="/login">
              สมัครสมาชิก
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="ค้นหาอีเวนต์..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-sm font-medium py-2 transition-smooth hover:text-primary"
            >
              <Home className="h-4 w-4" />
              <span>หน้าแรก</span>
            </Link>
            <Link 
              to="/events" 
              className="flex items-center space-x-2 text-sm font-medium py-2 transition-smooth hover:text-primary"
            >
              <Calendar className="h-4 w-4" />
              <span>อีเวนต์ทั้งหมด</span>
            </Link>
            <Link 
              to="/my-tickets" 
              className="flex items-center space-x-2 text-sm font-medium py-2 transition-smooth hover:text-primary"
            >
              <Ticket className="h-4 w-4" />
              <span>ตั๋วของฉัน</span>
            </Link>
            <Link 
              to="/contact" 
              className="flex items-center space-x-2 text-sm font-medium py-2 transition-smooth hover:text-primary"
            >
              <Phone className="h-4 w-4" />
              <span>ติดต่อเรา</span>
            </Link>
            <Link 
              to="/admin" 
              className="flex items-center space-x-2 text-sm font-medium py-2 transition-smooth hover:text-primary"
            >
              <Settings className="h-4 w-4" />
              <span>Admin</span>
            </Link>
            <div className="flex flex-col space-y-2 pt-2 border-t border-border/40">
              <Button variant="ghost" size="sm" className="justify-start" asChild>
                <Link to="/login">
                  <User className="h-4 w-4 mr-2" />
                  เข้าสู่ระบบ
                </Link>
              </Button>
              <Button variant="thai" size="sm" asChild>
                <Link to="/login">
                  สมัครสมาชิก
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;