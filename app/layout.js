import './globals.css';

export const metadata = {
  title: 'Dashboard | Oura Insights',
  description: 'Personal dashboard with Oura health insights',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-900 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
