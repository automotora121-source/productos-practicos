import { site } from "@/config";
import { Icon } from "./Icons";
import { Logo } from "./Logo";
import { waLink } from "@/lib/whatsapp";
import type { IconName } from "@/config/types";

function SocialIcon({
  icon,
  href,
  label,
}: {
  icon: IconName;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-14 w-14 items-center justify-center rounded-full border border-on-footer/25 text-on-footer transition-colors hover:border-accent-light hover:text-accent-light"
    >
      <Icon name={icon} className="h-9 w-9" />
    </a>
  );
}

export function Footer() {
  const { brand, footer, whatsapp } = site;
  const title = "font-display text-xl font-bold text-on-footer";
  return (
    <footer className="bg-footer text-on-footer-muted">
      <div className="container-site py-8 md:py-10">
        <div className="grid gap-6 text-center md:grid-cols-2 md:gap-10 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo variant="dark" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              {footer.text}
            </p>
          </div>

          <div className="md:justify-self-end md:text-left">
            <h3 className={title}>{footer.contactTitle}</h3>
            <div className="mt-3 flex flex-wrap justify-center gap-3 md:justify-start">
              <SocialIcon
                icon="whatsapp"
                href={waLink(whatsapp.messages.general)}
                label={whatsapp.display}
              />
              {brand.instagram && (
                <SocialIcon
                  icon="instagram"
                  href={brand.instagram.url}
                  label={brand.instagram.handle}
                />
              )}
              {brand.facebook?.url && (
                <SocialIcon
                  icon="facebook"
                  href={brand.facebook.url}
                  label={brand.facebook.handle}
                />
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-on-footer/15 pt-4 text-sm sm:flex-row sm:justify-between">
          <span>
            {footer.copyright
              .replace("{year}", String(new Date().getFullYear()))
              .replace("{name}", brand.name)}
          </span>
          <span>{footer.shipping}</span>
        </div>
      </div>
    </footer>
  );
}
