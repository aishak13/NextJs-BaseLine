import "../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Next.js Study Platform",
  description: "Learn Next.js — topics, code examples and results"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
