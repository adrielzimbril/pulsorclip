import { t } from "@pulsorclip/core/i18n";
import type { AppLocale } from "@pulsorclip/core/shared";
import { externalLinks } from "@/lib/external-links";

export function SiteFooter({ locale }: { locale: AppLocale }) {
  return (
    <footer className="rounded-[24px] border border-line bg-surface px-4 py-5 sm:rounded-[28px] sm:px-6 sm:py-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <p className="text-sm font-semibold">{t(locale, "footerCredits")}</p>
          <p className="mt-1 text-sm text-muted">{t(locale, "creatorRole")}</p>
          <p className="mt-4 text-[0.7rem] leading-relaxed text-muted uppercase tracking-wider opacity-70">
            {t(locale, "educationalDisclaimer")}
          </p>
        </div>
        <div className="max-w-2xl text-sm leading-7 text-muted">{t(locale, "footerLegal")}</div>
        <div className="flex flex-col gap-3 sm:items-end">
          <div className="flex flex-wrap gap-2">
            <a className="rounded-full border border-line px-4 py-2 text-sm font-semibold" href={externalLinks.githubRepo} rel="noreferrer" target="_blank">
              {t(locale, "forkLabel")}
            </a>
            <a className="rounded-full border border-line px-4 py-2 text-sm font-semibold" href={externalLinks.telegramBot} rel="noreferrer" target="_blank">
              {t(locale, "telegramLabel")}
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            <a className="text-sm text-muted underline underline-offset-4" href={externalLinks.githubProfile} rel="noreferrer" target="_blank">
              {t(locale, "githubLabel")}
            </a>
            <a className="text-sm text-muted underline underline-offset-4" href={externalLinks.website} rel="noreferrer" target="_blank">
              {t(locale, "websiteLabel")}
            </a>
            <a className="text-sm text-muted underline underline-offset-4" href="/privacy">
              {t(locale, "navPrivacy")}
            </a>
            <a className="text-sm text-muted underline underline-offset-4" href="/dmca">
              {t(locale, "navDmca")}
            </a>
            <a className="text-sm font-semibold" href="#top">
              {t(locale, "backToTop")}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-8">
        <a className="opacity-70 transition hover:opacity-100" href="https://twelve.tools" rel="noreferrer" target="_blank">
          <img
            alt={t(locale, "featuredOnTwelveTools")}
            className="h-9 w-auto invert dark:invert-0"
            height="54"
            src="https://twelve.tools/badge0-white.svg"
            width="200"
          />
        </a>
        <a className="opacity-70 transition hover:opacity-100" href="https://wired.business" rel="noreferrer" target="_blank">
          <img
            alt={t(locale, "featuredOnWiredBusiness")}
            className="h-9 w-auto invert dark:invert-0"
            height="54"
            src="https://wired.business/badge0-white.svg"
            width="200"
          />
        </a>
      </div>
    </footer>
  );
}
