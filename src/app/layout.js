import './globals.css';

export const metadata = {
  title: 'Portfolio | Full-Stack Developer',
  description: 'A showcase of my professional work, skills, and experience as a Full-Stack Developer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark-theme">
      <body>{children}</body>
    </html>
  );
}
