import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import DonorsPage from "./pages/DonorsPage";
import RegisterPage from "./pages/RegisterPage";

export type Page = "donors" | "register";

export default function App() {
  const [page, setPage] = useState<Page>("donors");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <button
              type="button"
              onClick={() => setPage("donors")}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center crimson-glow">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-primary-foreground"
                  role="img"
                  aria-label="Blood drop icon"
                >
                  <title>Blood drop</title>
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-foreground tracking-tight">
                Blood Donors
              </span>
            </button>

            <nav className="flex items-center gap-1">
              <button
                type="button"
                data-ocid="nav.donors_link"
                onClick={() => setPage("donors")}
                className={`px-4 py-2 rounded-md text-sm font-medium font-body transition-colors ${
                  page === "donors"
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                All Donors
              </button>
              <button
                type="button"
                data-ocid="nav.register_link"
                onClick={() => setPage("register")}
                className={`px-4 py-2 rounded-md text-sm font-medium font-body transition-colors ${
                  page === "register"
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                Register
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {page === "donors" ? (
          <DonorsPage onNavigate={setPage} />
        ) : (
          <RegisterPage onNavigate={setPage} />
        )}
      </main>

      <footer className="border-t border-border py-6 mt-auto">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm text-muted-foreground font-body">
            &copy; {new Date().getFullYear()}. Built with{" "}
            <span className="text-primary">&hearts;</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      <Toaster richColors position="top-right" />
    </div>
  );
}
