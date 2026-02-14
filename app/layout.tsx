import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'San Valentín 💘',
  description: 'Una propuesta romántica, divertida y adorable'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
