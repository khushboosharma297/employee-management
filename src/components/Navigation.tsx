import { useState } from "react";
import { Menu, X, Users, BarChart3, Settings, FileText, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const menuItems = [
    { 
      label: "Dashboard", 
      icon: BarChart3, 
      submenu: ["Overview", "Analytics", "Reports"] 
    },
    { 
      label: "Employees", 
      icon: Users, 
      submenu: ["All Employees", "Departments", "Teams"] 
    },
    { 
      label: "Documents", 
      icon: FileText 
    },
    { 
      label: "Settings", 
      icon: Settings,
      submenu: ["Profile", "Preferences", "Security"]
    },
    { 
      label: "Notifications", 
      icon: Bell 
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <nav className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent/80 text-white shadow-lg">
              <Users className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              EmployeeHub
            </span>
          </div>

          {/* Desktop Horizontal Menu */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isActive = activeSubmenu === item.label;

              return (
                <div key={item.label} className="relative group">
                  <Button
                    variant="ghost"
                    className="gap-2 hover:bg-muted transition-colors"
                    onMouseEnter={() => hasSubmenu && setActiveSubmenu(item.label)}
                    onMouseLeave={() => hasSubmenu && setActiveSubmenu(null)}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>

                  {/* Submenu Dropdown */}
                  {hasSubmenu && (
                    <div
                      className={cn(
                        "absolute top-full left-0 mt-1 w-48 rounded-lg bg-popover border shadow-lg opacity-0 invisible transition-all duration-200 z-50",
                        isActive && "opacity-100 visible"
                      )}
                      onMouseEnter={() => setActiveSubmenu(item.label)}
                      onMouseLeave={() => setActiveSubmenu(null)}
                    >
                      <div className="p-2 space-y-1">
                        {item.submenu?.map((subitem) => (
                          <button
                            key={subitem}
                            className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-muted transition-colors"
                          >
                            {subitem}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2 animate-in slide-in-from-top">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isExpanded = activeSubmenu === item.label;

              return (
                <div key={item.label} className="space-y-1">
                  <button
                    className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => hasSubmenu && setActiveSubmenu(isExpanded ? null : item.label)}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {hasSubmenu && (
                      <span className={cn("transition-transform", isExpanded && "rotate-180")}>
                        ▼
                      </span>
                    )}
                  </button>

                  {/* Mobile Submenu */}
                  {hasSubmenu && isExpanded && (
                    <div className="ml-8 space-y-1 animate-in slide-in-from-top">
                      {item.submenu?.map((subitem) => (
                        <button
                          key={subitem}
                          className="w-full text-left px-4 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                        >
                          {subitem}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
};