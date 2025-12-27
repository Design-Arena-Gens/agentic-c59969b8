export const metadata = {
  title: 'Design Arena - Guía Completa',
  description: 'Descubre todo lo que puedes hacer con Builders, Data Visualization y UI Components en Design Arena',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
