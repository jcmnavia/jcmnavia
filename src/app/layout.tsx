import type {Metadata, Viewport} from 'next';
import {Big_Shoulders, Instrument_Sans, JetBrains_Mono} from 'next/font/google';
import './globals.css';
import {MotionRoot} from './components/site/motion-root';
import {AnchorScroll} from './components/site/anchor-scroll';
import {profile} from './content/profile';

const shoulders = Big_Shoulders({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-shoulders',
  display: 'swap',
  adjustFontFallback: false,
});
const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const description =
  'Senior full stack engineer and co-founder engineer at Ciarem AI. I build React, Node and Python products with AI systems and agents in the engineering loop.';

const title = 'Juan Camilo Marín Navia, senior full stack engineer';

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: {canonical: '/'},
  openGraph: {
    title,
    description,
    type: 'profile',
    url: '/',
    siteName: profile.name,
    locale: 'en_US',
  },
  twitter: {card: 'summary_large_image', title, description},
};

// Tells search engines who this page is about and where else to find them.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateModified: process.env.NEXT_PUBLIC_LAST_UPDATED,
  mainEntity: {
    '@type': 'Person',
    name: profile.name,
    url: profile.siteUrl,
    image: `${profile.siteUrl}/images/me.jpg`,
    jobTitle: profile.title,
    description,
    worksFor: [
      {'@type': 'Organization', name: 'Ciarem AI'},
      {'@type': 'Organization', name: 'Treble.ai', url: 'https://treble.ai'},
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Medellín',
      addressCountry: 'CO',
    },
    knowsLanguage: ['es', 'en'],
    sameAs: profile.socials.map((s) => s.href),
  },
};

export const viewport: Viewport = {
  themeColor: '#2036e6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang='en'
      className={`${shoulders.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <AnchorScroll />
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
