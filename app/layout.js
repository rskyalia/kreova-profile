import './globals.css';
const title = 'Kreova Studio | Creative Ideas, Digital Impact';
const description = 'Creative studio di Malang untuk website, identitas visual, dan desain media sosial.';
export const metadata = {
  metadataBase: new URL('https://kreovaprofile.vercel.app'),
  title,
  description,
  openGraph: { title, description, images: ['/logo.png'], locale: 'id_ID', type: 'website' },
  icons: { icon: '/cats/c4.png' },
};
export const viewport = { themeColor: '#6C151E' };
export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;900&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
