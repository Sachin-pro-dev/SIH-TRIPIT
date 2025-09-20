import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Home,
  Map,
  Users,
  Shield,
  Wifi,
  Bot,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  AlertTriangle,
} from "lucide-react";

const navigationItems = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Plan Trip", url: "/plan", icon: Map },
  { title: "Community", url: "/community", icon: Users },
  { title: "Safety", url: "/safety", icon: Shield },
  { title: "Mesh Chat", url: "/mesh", icon: Wifi },
  { title: "AI Assistant", url: "/chat", icon: Bot },
];

export function Navigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  // Emergency SOS handler
  const handleEmergencySOS = () => {
    // This would trigger the emergency protocol
    console.log("Emergency SOS activated!");
    // Future: Open emergency dialog, send location, contact authorities
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-navbar items-center">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="border border-border rounded-lg p-2">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <span className="font-bold text-lg hidden sm:inline">TripIt SafeGuard</span>
          <span className="font-bold text-lg sm:hidden">TripIt</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 ml-8">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.url}
                to={item.url}
                className={cn(
                  "nav-item",
                  isActive(item.url) && "active"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right side utilities */}
        <div className="flex items-center space-x-4 ml-auto">
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-4 w-4" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              3
            </Badge>
          </Button>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <span className="hidden lg:inline text-sm">John Doe</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link to="/profile">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Emergency SOS Button */}
          <Button 
            onClick={handleEmergencySOS}
            className="sos-button"
            size="sm"
          >
            <AlertTriangle className="h-4 w-4 mr-1" />
            SOS
          </Button>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <nav className="flex flex-col space-y-2 mt-8">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.url}
                      to={item.url}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "nav-item",
                        isActive(item.url) && "active"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}