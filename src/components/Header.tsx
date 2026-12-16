import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/work" },
  { label: "About", path: "/about" },
  { label: "Resume", path: "/resume" },
];

const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the page changes
  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="font-display text-2xl font-semibold tracking-tight text-foreground hover:text-accent transition-colors"
          >
            Allison Fuller
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              item.path.endsWith(".pdf") ? (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "text-sm font-medium tracking-wide uppercase transition-all duration-300",
                    "hover:text-accent relative",
                    "after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-accent after:transition-all after:duration-300",
                    "hover:after:w-full",
                    "text-muted-foreground"
                  )}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium tracking-wide uppercase transition-all duration-300",
                    "hover:text-accent relative",
                    "after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-accent after:transition-all after:duration-300",
                    "hover:after:w-full",
                    location.pathname === item.path
                      ? "text-foreground after:w-full"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden md:inline-flex px-6 py-2.5 bg-foreground text-background text-sm font-medium tracking-wide uppercase rounded-full hover:bg-accent transition-colors duration-300"
          >
            Contact
          </Link>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-6 py-4 flex flex-col">
            {[...navItems, { label: "Contact", path: "/contact" }].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "py-3 text-base font-medium tracking-wide uppercase border-b border-border last:border-b-0",
                  location.pathname === item.path ? "text-accent" : "text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
