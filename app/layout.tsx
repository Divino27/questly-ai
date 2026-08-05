import "./globals.css";

import { AuthProvider } from "../providers/AuthProvider";

export const metadata = {
  title: "Questly AI",
  description: "AI-powered Question Bank & Assessment Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <AuthProvider>

          {children}

        </AuthProvider>

      </body>
    </html>
  );
}