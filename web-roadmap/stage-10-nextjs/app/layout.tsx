import React from "react";

export const metadata = {
  title: "VIT Survival Hub",
  description: "Quick campus tools and shared notes built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a href="/">Home</a> | <a href="/notes">Notes</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
