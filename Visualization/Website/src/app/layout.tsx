export const metadata = {
  metadataBase: new URL('https://secondearth.jasonindata.com'),
  title: 'Second Earth · JasonInData',
  description: 'Space exploration and exoplanet discovery project',
  openGraph: {
    title: 'The Search for a Second Earth',
    description: 'Space exploration and exoplanet discovery project',
    url: '/',
    siteName: 'JasonInData',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'The Search for a Second Earth' },
};

import './globals.css';
import JidBar from '../components/JidBar';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`min-h-screen bg-[#0b1020] text-slate-100 antialiased ${inter.variable} ${inter.className}`}>
        <JidBar project="second-earth" name="Second Earth" theme="dark" />
        <div className="flex min-h-screen flex-col">

          {/* Main content container: full width, no top padding to remove any top gap */}
          <main id="main" className="flex-1 w-full mx-auto px-0 pt-0 pb-8">
            {children}
          </main>

          <footer className="border-t border-white/10 text-sm text-slate-400 text-center py-8">
            <div className="max-w-6xl mx-auto px-6">
              <p>
                A <a href="https://www.jasonindata.com" className="text-slate-300 hover:text-white">JasonInData</a> project
                {' · '}
                <a href="https://github.com/Thespaceblade/The-Search-for-a-Second-Earth" className="text-slate-300 hover:text-white">Source</a>
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
