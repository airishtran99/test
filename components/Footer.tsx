import { nav } from "@/data/content";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";
import { T } from "./T";

const socialColors: Record<string, string> = {
  zalo: "hover:bg-[#d6e8ff]",
  facebook: "hover:bg-[#dbe6ff]",
  tiktok: "hover:bg-peach-200",
  youtube: "hover:bg-[#ffd9d9]",
};

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-[3px] border-ink bg-ink text-cream">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <div className="inline-block rounded-2xl bg-cream px-3 py-2 text-ink">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-cream/80">{site.description}</p>
          <ul className="mt-6 flex gap-3" aria-label="Mạng xã hội">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`grid size-12 place-items-center rounded-full border-2 border-cream bg-cream text-ink transition duration-300 hover:-translate-y-1 hover:rotate-6 ${socialColors[s.icon]}`}
                >
                  <SocialIcon name={s.icon} className="size-6" />
                  <span className="sr-only">{s.name} (mở tab mới)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Liên kết chân trang">
          <h2 className="mb-4 text-lg font-bold text-butter-300">Khám phá</h2>
          <ul className="grid gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-cream/85 transition hover:text-butter-300">
                  <T t={item.label} />
                </a>
              </li>
            ))}
            <li>
              <a href="#register" className="text-cream/85 transition hover:text-butter-300">
                Đăng ký học thử
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-lg font-bold text-butter-300">Liên hệ</h2>
          <address className="grid gap-3 not-italic">
            <a href={site.contact.phoneHref} className="flex gap-3 text-cream/85 hover:text-butter-300">
              <Icon name="phone" className="mt-0.5 size-5 shrink-0" /> {site.contact.phone} (Zalo)
            </a>
            <a href={`mailto:${site.contact.email}`} className="flex gap-3 text-cream/85 hover:text-butter-300">
              <Icon name="mail" className="mt-0.5 size-5 shrink-0" /> {site.contact.email}
            </a>
            <p className="flex gap-3 text-cream/85">
              <Icon name="pin" className="mt-0.5 size-5 shrink-0" /> {site.contact.address}
            </p>
            <p className="flex gap-3 text-cream/85">
              <Icon name="clock" className="mt-0.5 size-5 shrink-0" /> {site.contact.hours}
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="container-x py-5 text-center text-sm text-cream/70">
          © {year} {site.fullName}. Made with 💛 for happy learners.
        </p>
      </div>
    </footer>
  );
}
