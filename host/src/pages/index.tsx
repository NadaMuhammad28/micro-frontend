import localFont from 'next/font/local';
import { HeroSection } from '@/components/home/HeroSection';
import { WhyMfSection } from '@/components/home/WhyMfSection';
import { RemoteCtaSection } from '@/components/home/RemoteCtaSection';
import { HomeFooter } from '@/components/home/HomeFooter';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export default function Home() {
  return (
    <main className={`${geistSans.variable} ${geistMono.variable}`}>
      <HeroSection />
      <WhyMfSection />
      <RemoteCtaSection />
      <HomeFooter />
    </main>
  );
}
