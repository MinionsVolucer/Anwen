import { Sora } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import CartDrawer from './components/CartDrawer';
import CookieConsent from './components/CookieConsent';
import { CartProvider } from './lib/cart-context';
import { SITE_URL } from './lib/site';

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Anwen · quietly feminine',
  description:
    'Anwen — moda feminina premium minimalista. Romantismo moderno em peças atemporais para mulheres que entendem que o verdadeiro luxo é silencioso.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Anwen · quietly feminine',
    description: 'Vestir-se de feminilidade.',
    url: '/',
    siteName: 'Anwen',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anwen · quietly feminine',
    description: 'Vestir-se de feminilidade.',
  },
};

export const viewport = {
  themeColor: '#FBF7F2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={sora.variable} suppressHydrationWarning>
      <body>
        <CartProvider>
          <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
          <PageTransition />
          <div className="page-content">
            <Header />
            <main id="conteudo">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <CookieConsent />
        </CartProvider>
      </body>
    </html>
  );
}
