export const metadata = {
  title: "NovaMarket",
  description: "Achetez et vendez au Bénin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
