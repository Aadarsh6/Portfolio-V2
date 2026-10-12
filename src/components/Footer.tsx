import { ArrowUp } from "lucide-react";
import { socials } from "../Data/Socials";
import SocialLink from "./SocialLink";
import Container from "./Ui/Container";

function Footer() {
  return (
    <footer className="border-t border-hairline">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-semibold tracking-tight text-ink">
            Aadarsh Mishra
          </p>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
            Full-stack developer · Delhi, India
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {socials
            .filter((s) => s.icon !== "mail")
            .map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
        </div>
      </Container>

      <div className="border-t border-hairline">
        <Container className="flex flex-col gap-2 py-5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/35 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Aadarsh Mishra</span>
          <span className="flex items-center gap-5">
            <span className="hidden sm:inline">
              React · TypeScript · Tailwind
            </span>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              Top
              <ArrowUp size={11} aria-hidden="true" />
            </a>
            
            <button
  onClick={() => window.dispatchEvent(new CustomEvent("portfolio:terminal"))}
  className="inline-flex items-center gap-1.5 uppercase transition-colors hover:text-accent"
>
  Terminal
  <span className="hidden sm:inline">⌘K</span>
</button>

          </span>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;