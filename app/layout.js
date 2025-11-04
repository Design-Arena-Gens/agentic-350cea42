import './globals.css';

export const metadata = {
  title: 'Radar Megatrends',
  description: 'Visualisation d’un radar de mégatendances sectorielles',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
