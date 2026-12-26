import Image from "next/image";
import logo from "@/assets/forest-horizon.png";
import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";

import { Header } from "@/components/header/header";
import { isLocale } from "@/i18n/config";

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const { nav } = getDictionary(locale);
  return (
    <div lang={locale}>
      <Header locale={locale} />
      {children}
      <footer className="siteFooter">
        <Link href={`/${locale}`}>
          <Image src={logo} alt="" width={54} />
          Nicolas Gomes
        </Link>
        <Link href={`/${locale}/projects`}>{nav.projects}</Link>
        <Link href={`/${locale}/experiences`}>{nav.experiences}</Link>
        <Link href={`/${locale}/education`}>{nav.education}</Link>
        <Link href={`/${locale}/skills`}>{nav.skills}</Link>
        <Link href={`/${locale}/contact`}>{nav.contact}</Link>
      </footer>
    </div>
  );
}
