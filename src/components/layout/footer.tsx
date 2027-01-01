"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Phone, MapPin, Clock, InstagramLogo, FacebookLogo, YoutubeLogo, XLogo, TiktokLogo, PinterestLogo, LinkedinLogo, House } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_INFO, SITE_CONFIG, SOCIAL_LINKS, FOOTER_SERVICE_SLUGS } from "@/lib/constants";

const YELP_PATH =
  "m7.6885 15.1415-3.6715.8483c-.3769.0871-.755.183-1.1452.155-.2611-.0188-.5122-.0414-.7606-.213a1.179 1.179 0 0 1-.331-.3594c-.3486-.5519-.3656-1.3661-.3697-2.0004a6.2874 6.2874 0 0 1 .3314-2.0642 1.857 1.857 0 0 1 .1073-.2474 2.3426 2.3426 0 0 1 .1255-.2165 2.4572 2.4572 0 0 1 .1563-.1975 1.1736 1.1736 0 0 1 .399-.2831 1.082 1.082 0 0 1 .4592-.0837c.2355.0016.5139.052.91.1734.0555.0191.1237.0382.1856.0572.3277.1013.7048.2404 1.1499.3987.6863.2404 1.3663.487 2.0463.7397l1.2117.4423c.2217.0807.4363.18.6412.297.174.0984.3273.2298.4512.387a1.217 1.217 0 0 1 .192.4309 1.2205 1.2205 0 0 1-.872 1.4522c-.0468.0151-.0852.0239-.1085.0293l-1.105.2553-.0031-.001zM18.8208 7.565a1.8506 1.8506 0 0 0-.2042-.1754 2.4082 2.4082 0 0 0-.2077-.1394 2.3607 2.3607 0 0 0-.2269-.109 1.1705 1.1705 0 0 0-.482-.0796 1.0862 1.0862 0 0 0-.4498.1263c-.2107.1048-.4388.2732-.742.5551-.042.0417-.0947.0886-.142.133-.2502.2351-.5286.5252-.8599.863a114.6363 114.6363 0 0 0-1.5166 1.5629l-.8962.9293a4.1897 4.1897 0 0 0-.4466.5483 1.541 1.541 0 0 0-.2364.5459 1.2199 1.2199 0 0 0 .0107.4518l.0046.02a1.218 1.218 0 0 0 1.4184.923 1.162 1.162 0 0 0 .1105-.0213l4.7781-1.104c.3766-.087.7587-.1667 1.097-.3631.2269-.1316.4428-.262.5909-.5252a1.1793 1.1793 0 0 0 .1405-.4683c.0733-.6512-.2668-1.3908-.5403-1.963a6.2792 6.2792 0 0 0-1.2001-1.7103zM8.9703.0754a8.6724 8.6724 0 0 0-.83.1564c-.2754.066-.548.1383-.8146.2236-.868.2844-2.0884.8063-2.295 1.8065-.1165.5655.1595 1.1439.3737 1.66.2595.6254.614 1.1889.9373 1.7777.8543 1.5545 1.7245 3.0993 2.5922 4.6457.259.4617.5416 1.0464 1.043 1.2856a1.058 1.058 0 0 0 .1013.0383c.2248.0851.4699.1016.7041.0471a4.3015 4.3015 0 0 0 .0418-.0097 1.2136 1.2136 0 0 0 .5658-.3397 1.1033 1.1033 0 0 0 .079-.0822c.3463-.435.3454-1.0833.3764-1.6134.1042-1.771.2139-3.5423.3009-5.3142.0332-.6712.1055-1.3333.0655-2.0096-.0328-.5579-.0368-1.1984-.3891-1.6563-.6218-.8073-1.9476-.741-2.8523-.6158zm2.084 15.9505a1.1053 1.1053 0 0 0-1.2306-.4145 1.1398 1.1398 0 0 0-.1526.0633 1.4806 1.4806 0 0 0-.2171.1354c-.1992.1475-.3668.3392-.5196.5315-.0386.049-.074.1143-.12.1562l-.7686 1.0573a113.9168 113.9168 0 0 0-1.2913 1.789c-.278.3895-.5184.7184-.7083 1.0094-.036.0547-.0734.116-.1075.1647-.2277.3522-.3566.6092-.4228.8381a1.0945 1.0945 0 0 0-.046.4721c.0211.1655.0768.3246.1635.467.046.0715.0957.1406.1487.207a2.334 2.334 0 0 0 .1754.1825 1.843 1.843 0 0 0 .2108.1732c.5304.369 1.1112.6342 1.722.8391a6.0958 6.0958 0 0 0 1.5716.3004c.091.0046.1821.0025.2728-.006a2.3878 2.3878 0 0 0 .2506-.0351 2.3862 2.3862 0 0 0 .2447-.071 1.1927 1.1927 0 0 0 .4175-.2658c.1127-.113.1994-.249.2541-.3989.0889-.2214.1473-.5026.1857-.92.0034-.0593.0118-.1305.0177-.1958.0304-.3463.0443-.7531.0666-1.2315.0375-.7357.067-1.4681.0903-2.2026 0 0 .0495-1.3053.0494-1.306.0113-.3008.002-.6342-.0814-.9336a1.396 1.396 0 0 0-.1756-.4054zm8.6754 2.0439c-.1605-.176-.3878-.3514-.7462-.5682-.0518-.0288-.1124-.0674-.1684-.1009-.2985-.1795-.658-.3684-1.078-.5965a120.7615 120.7615 0 0 0-1.9427-1.042l-1.1515-.6107c-.0597-.0175-.1203-.0607-.1766-.0878-.2212-.1058-.4558-.2045-.6992-.2498a1.4915 1.4915 0 0 0-.2545-.0265 1.1527 1.1527 0 0 0-.1648.01 1.1077 1.1077 0 0 0-.9227.9133 1.4186 1.4186 0 0 0 .0159.439c.0563.3065.1932.6096.3346.875l.615 1.1526c.3422.65.6884 1.2963 1.0435 1.9406.229.4202.4196.7799.5982 1.078.0338.056.0721.1163.1011.1682.2173.3584.392.584.569.7458.1146.1107.252.195.4026.247.1583.0525.326.071.4919.0546a2.368 2.368 0 0 0 .251-.0435c.0817-.022.1622-.048.241-.0784a1.863 1.863 0 0 0 .2475-.1143 6.1018 6.1018 0 0 0 1.2818-.9597c.4596-.4522.8659-.9454 1.182-1.51.044-.08.0819-.163.1138-.2483a2.49 2.49 0 0 0 .0773-.2411c.0186-.083.033-.1669.0429-.2513a1.188 1.188 0 0 0-.0565-.491 1.0933 1.0933 0 0 0-.248-.4041zm2.86 3.742a.8523.8523 0 0 1-.111.4236c-.074.132-.178.2377-.3115.3172a.8428.8428 0 0 1-.4385.119.847.847 0 0 1-.4373-.1179.8526.8526 0 0 1-.3125-.3171.8548.8548 0 0 1-.111-.4248c0-.1526.038-.2958.1143-.4294a.8405.8405 0 0 1 .315-.3159.849.849 0 0 1 .4315-.1156.8514.8514 0 0 1 .4294.1144.84.84 0 0 1 .316.3148.8494.8494 0 0 1 .1156.4317zm-.1202 0c0-.1328-.0332-.256-.0996-.3698s-.1564-.2038-.2702-.2702a.7125.7125 0 0 0-.371-.1007.7204.7204 0 0 0-.3698.0996.7487.7487 0 0 0-.2713.2702.7181.7181 0 0 0-.0996.3709c0 .132.0332.2557.0996.371a.7355.7355 0 0 0 .2713.2713.7354.7354 0 0 0 .3698.0985.7205.7205 0 0 0 .3698-.0996.7423.7423 0 0 0 .2702-.2691.7186.7186 0 0 0 .1008-.3721zm-.577.0584.2724.4522h-.1922l-.237-.4052h-.1546v.4052h-.1695v-1.02h.2988c.1268 0 .2195.0247.2783.0744.0595.0496.0892.1252.0892.2267a.2785.2785 0 0 1-.0492.1625c-.032.0466-.0775.0813-.1362.1042zm-.0412-.1408a.1532.1532 0 0 0 .056-.1214c0-.0573-.0164-.0981-.0491-.1225-.0329-.0251-.0847-.0377-.1557-.0377h-.1214v.3285h.1237c.061 0 .1098-.0157.1465-.047z";

const ICON = "size-5 text-white";

// Redes del pie, en el mismo orden que sameAs. Nextdoor usa la casa (decisión de Randy, 23-nov).
const SOCIAL_ITEMS = [
  { href: SOCIAL_LINKS.instagram, label: "@clinicanuevasaludgessner", hover: "group-hover:bg-linear-to-br group-hover:from-purple-500 group-hover:via-pink-500 group-hover:to-orange-400", icon: <InstagramLogo className={ICON} weight="fill" /> },
  { href: SOCIAL_LINKS.facebook, label: "Nueva Salud Gessner", hover: "group-hover:bg-blue-600", icon: <FacebookLogo className={ICON} weight="fill" /> },
  { href: SOCIAL_LINKS.youtube, label: "@NuevaSaludGessner", hover: "group-hover:bg-red-600", icon: <YoutubeLogo className={ICON} weight="fill" /> },
  { href: SOCIAL_LINKS.x, label: "@ClinicaGessner", hover: "group-hover:bg-black", icon: <XLogo className={ICON} weight="bold" /> },
  { href: SOCIAL_LINKS.tiktok, label: "@clinicahispananuevasalud", hover: "group-hover:bg-black", icon: <TiktokLogo className={ICON} weight="fill" /> },
  { href: SOCIAL_LINKS.pinterest, label: "clinicanuevasaludgessner", hover: "group-hover:bg-red-600", icon: <PinterestLogo className={ICON} weight="fill" /> },
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", hover: "group-hover:bg-blue-700", icon: <LinkedinLogo className={ICON} weight="fill" /> },
  { href: SOCIAL_LINKS.yelp, label: "Yelp", hover: "group-hover:bg-red-700", icon: <svg viewBox="0 0 24 24" fill="currentColor" className={ICON} aria-hidden="true"><path d={YELP_PATH} /></svg> },
  { href: SOCIAL_LINKS.nextdoor, label: "Nextdoor", hover: "group-hover:bg-green-600", icon: <House className={ICON} weight="fill" /> },
];

type FooterProps = {
  /** Año del copyright. Lo calcula el layout en el servidor: hacerlo aquí daba el error 418 en el cambio de año. */
  currentYear: number;
};

export function Footer({ currentYear }: FooterProps) {
  const t = useTranslations();
  const locale = useLocale();

  const homeHref = locale === "es" ? "/" : `/${locale}`;
  const localePrefix = locale === "es" ? "" : `/${locale}`;

  // Navigation links with translations
  const navigationLinks = [
    { label: t("nav.services"), href: `${localePrefix}/#services` },
    { label: t("nav.promotions"), href: `${localePrefix}/#promociones` },
    { label: t("nav.chronicCare"), href: `${localePrefix}/#chronic-care` },
    { label: t("nav.blog"), href: `${localePrefix}/blog` },
    { label: t("nav.contact"), href: `${localePrefix}/#contact` },
  ];

  return (
    <footer className="bg-teal-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(4,minmax(0,1fr))_17rem] gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link href={homeHref} className="group flex items-center gap-3">
              <Image
                src="/images/logo.webp"
                alt="logo clinica hispana nueva salud gessner houston"
                width={53}
                height={56}
                className="w-[53px] h-14 bg-white rounded-lg p-1 transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <p className="text-lg font-bold group-hover:text-primary transition-colors duration-300">Nueva Salud</p>
                <p className="text-sm text-white/90">Gessner</p>
              </div>
            </Link>
            <p className="text-white/90 text-sm">
              {t("footer.description")}
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">{t("footer.contactTitle")}</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\D/g, "")}`}
                  className="group flex items-start gap-3 text-white/90 hover:text-white transition-all duration-300 hover:translate-x-1"
                >
                  <Phone className="size-5 mt-0.5 shrink-0 group-hover:text-primary transition-colors duration-300" weight="fill" aria-hidden="true" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-white/90 hover:text-white transition-all duration-300 hover:translate-x-1"
                >
                  <MapPin className="size-5 mt-0.5 shrink-0 group-hover:text-primary transition-colors duration-300" weight="fill" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/90">
                <Clock className="size-5 mt-0.5 shrink-0" weight="fill" />
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Main Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">{t("footer.servicesTitle")}</h3>
            <ul className="space-y-2">
              {FOOTER_SERVICE_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`${localePrefix}/services/${slug}`}
                    className="inline-flex items-center text-white/90 hover:text-white transition-all duration-300 hover:translate-x-1"
                  >
                    {t(`serviceData.${slug}.shortTitle`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`${localePrefix}/services`}
                  className="inline-flex items-center text-white font-medium hover:text-primary transition-all duration-300 hover:translate-x-1"
                >
                  {t("footer.allServices")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">{t("footer.quickLinksTitle")}</h3>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-white/90 hover:text-white transition-all duration-300 hover:translate-x-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & SEO Text */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">{t("footer.followUsTitle")}</h3>
            <div className="flex flex-col gap-2">
              {SOCIAL_ITEMS.map(({ href, label, hover, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-3 text-white/90 hover:text-white transition-all duration-300"
                >
                  <span className={`flex items-center justify-center size-10 shrink-0 rounded-full bg-white/15 ${hover} transition-all duration-300 group-hover:scale-110`} aria-hidden="true">
                    {icon}
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">{label}</span>
                </a>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\D/g, "")}`}
                className="group flex min-h-11 items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-full transition-all duration-300 hover:scale-105"
                aria-label={t("accessibility.callClinic")}
              >
                <Phone className="size-5" weight="fill" />
                <span className="text-sm">{t("common.call")}</span>
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-medium px-4 py-2.5 rounded-full transition-all duration-300 hover:scale-105"
                aria-label={t("accessibility.viewLocation")}
              >
                <MapPin className="size-5" weight="fill" />
                <span className="text-sm">{t("common.location")}</span>
              </a>
            </div>
            <p className="text-white/90 text-sm mt-4">
              {t("footer.seoText")}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative mt-10 pt-8 text-center text-white/80 text-sm">
          {/* Gradient separator */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-px bg-linear-to-r from-transparent via-white/40 to-transparent" />
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. {t("footer.copyright")}
          </p>
          <p className="mt-2 text-white/80">
            {t("footer.tagline")}
          </p>
          <p className="mt-2">
            <Link
              href={`${localePrefix}/privacy`}
              className="text-white/70 hover:text-white transition-colors duration-300"
            >
              {t("privacy.linkText")}
            </Link>
          </p>
          <p className="mt-3 text-white/70">
            {t("footer.createdBy")}{" "}
            <a
              href="https://rcweb.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-green-light transition-colors duration-300 font-semibold"
            >
              RC Web Solutions LLC
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
