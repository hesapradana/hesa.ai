import Link from "next/link";
import { DeployButton } from "./deploy-button";
import { ThemeSwitcher } from "./theme-switcher";
import { ColorThemeSwitcher } from "./color-theme-switcher";

export const Header = () => {
  return (
    <div className="fixed right-0 left-0 w-full top-0 bg-background border-b border-border z-50">
      <div className="flex justify-between items-center p-4">
        <div className="flex flex-row items-center gap-6 shrink-0">
          <Link href="/" className="flex flex-row items-center gap-2">
            <div className="font-bold text-xl text-foreground">
              Hesa.AI
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link 
              href="/chat" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Chat
            </Link>
            <Link 
              href="/models" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Models
            </Link>
          </nav>
        </div>
        <div className="flex flex-row items-center gap-2 shrink-0">
          <ColorThemeSwitcher />
          <ThemeSwitcher />
          <DeployButton />
        </div>
      </div>
    </div>
  );
};
