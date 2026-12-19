import './globals.css';

export const metadata = {
  title: 'NovaMarket',
  description: 'Bienvenue sur NovaMarket',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
