import { Container } from "@/components/container";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <Container
      as="footer"
      id="contact"
      className="flex flex-col justify-between gap-6 border-t border-line pt-7 pb-10 text-meta-lg tracking-normal text-faint tablet:flex-row"
    >
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex gap-[18px]">
        {profile.links.filter((link) => link.verified).map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              download={link.label === "Résumé" ? true : undefined}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex min-h-11 items-center no-underline transition-colors duration-150 hover:text-text tablet:min-h-0"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
