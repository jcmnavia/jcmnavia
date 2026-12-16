import type {Metadata, Viewport} from 'next';
import {Big_Shoulders, Instrument_Sans, JetBrains_Mono} from 'next/font/google';
import './globals.css';
import {MotionRoot} from './components/site/motion-root';
import {AnchorScroll} from './components/site/anchor-scroll';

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

export const metadata: Metadata = {
  title: 'Juan Camilo Marín Navia, senior full stack engineer',
  description,
  openGraph: {
    title: 'Juan Camilo Marín Navia, senior full stack engineer',
    description,
    type: 'website',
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
        <AnchorScroll />
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
