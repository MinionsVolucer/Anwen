import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  title: 'Anwen · quietly feminine',
  description:
    'Anwen — moda feminina premium minimalista. Romantismo moderno em peças atemporais para mulheres que entendem que o verdadeiro luxo é silencioso.',
  openGraph: {
    title: 'Anwen · quietly feminine',
    description: 'Vestir-se de feminilidade.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#FBF7F2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <PageTransition />
        <div className="page-content">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
