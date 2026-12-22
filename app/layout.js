import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mono',
});

const metaTitle = 'Mohamed Musharaf | Full-Stack Software Engineer & AI-Integrated Product Developer';
const metaDescription =
  'Full-Stack Software Engineer building end-to-end SaaS products, modern web applications, and AI-integrated solutions — from idea to production.';

export const metadata = {
  title: metaTitle,
  description: metaDescription,
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: metaTitle,
    description: metaDescription,
  },
};

// Dev only: browser extensions (e.g. Bitdefender) add these attributes before hydration and trigger mismatch warnings.
const stripExtensionAttrs = `(() => {
  const isExtAttr = (n) => n === 'bis_skin_checked' || n === 'bis_register' || n.startsWith('__processed_');
  const clean = (el) => {
    for (const { name } of [...el.attributes]) if (isExtAttr(name)) el.removeAttribute(name);
  };
  const observer = new MutationObserver((records) => {
    for (const r of records) if (r.type === 'attributes' && isExtAttr(r.attributeName)) r.target.removeAttribute(r.attributeName);
  });
  observer.observe(document.documentElement, { attributes: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('*').forEach(clean));
  window.addEventListener('load', () => setTimeout(() => observer.disconnect(), 3000));
})();`;

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrainsMono.variable} suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === 'development' ? (
          <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: stripExtensionAttrs }} />
        ) : null}
        {/* Extensions inject their own <script> into <head>; React can pair it with this one by position. */}
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen overflow-x-hidden bg-black tracking-[-0.02em] text-white antialiased selection:bg-red-900 selection:text-white"
      >
        <div className="scroll-progress" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
