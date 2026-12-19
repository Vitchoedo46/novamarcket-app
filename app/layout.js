import './globals.css';
import InstallButton from './InstallButton';

export const metadata = {
  title: 'NovaMarket',
  description: 'Bienvenue sur NovaMarket',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'NovaMarket',
    statusBarStyle: 'default',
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
      </body>
    </html>
  );
}
