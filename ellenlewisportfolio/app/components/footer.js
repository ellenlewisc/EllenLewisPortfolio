import { socialLinks } from "./socialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night text-moon-soft/70">
      <div className="wrap flex flex-col items-center justify-between gap-3 py-6 sm:h-[88px] sm:flex-row sm:py-0">
        <p className="text-sm">© {new Date().getFullYear()} Ellen Lewis, Halifax, Nova Scotia</p>
        <div className="flex gap-1">
          {socialLinks.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="icon-link hover:text-lantern">
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
