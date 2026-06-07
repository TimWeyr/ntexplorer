import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AtlasProvider } from '@/context/AtlasContext';
import { TooltipProvider } from '@/components/ui/tooltip';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Neurotransmitter-Atlas | Dopamin & Psychopharmakologie',
  description:
    'Interaktiver Neurotransmitter-Atlas: Dopaminsystem, Bahnen, Hirnareale, Störungen und Wirkprinzipien visualisiert und erklärt.',
  keywords: [
    'Dopamin',
    'Neurotransmitter',
    'Psychopharmakologie',
    'Bahnen',
    'Hirnareale',
    'Medizin',
    'Lernatlas',
  ],
  authors: [{ name: 'Neurotransmitter-Atlas' }],
  robots: 'noindex', // local app
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        <AtlasProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </AtlasProvider>
      </body>
    </html>
  );
}
