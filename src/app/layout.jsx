import "./globals.css";

export const metadata = {
  title: "Maati Properties",
  description: "Building Spaces. Creating Legacies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}