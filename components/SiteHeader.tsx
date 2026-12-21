import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: { pathname: "/", hash: "how-it-works" }, label: "How it works" },
  { href: { pathname: "/", hash: "questions" }, label: "Questions" },
] as const;

type Props = {
  /** The landing-page links. Off where they would only distract, such as the dashboard. */
  showNav?: boolean;
  /** Off on pages that are English-only for now: the dashboard and sign-in. */
  showLanguageSwitch?: boolean;
  /** Extra controls at the far right, such as the account menu. */
  actions?: React.ReactNode;
};

export function SiteHeader({ showNav = true, showLanguageSwitch = true, actions }: Props) {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
      <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold text-ink">
        <img src="/calyx-mark.svg" alt="" width={32} height={32} />
        Calyx
      </Link>

      <div className="flex items-center gap-6">
        {showNav && (
          <nav
            aria-label="Main"
            className="hidden items-center gap-6 text-sm font-medium text-muted sm:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href.hash}
                href={link.href}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-2">
          {showLanguageSwitch && <LanguageSwitch />}
          <ThemeToggle />
        </div>
        {actions}
      </div>
    </header>
  );
}