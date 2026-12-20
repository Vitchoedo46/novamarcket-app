import './globals.css';
import InstallButton from './InstallButton';

export const metadata = {
  title: 'NovaMarket',
  description: 'Bienvenue sur NovaMarket',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'NovaMarket',
    statusBarStyle: 'default',
  },
  icons: {
    icon: '/icon-192.jpg',
    apple: '/icon-192.jpg',
  },
};

export const viewport = {
  themeColor: '#2b3bff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <InstallButton />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js');
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
