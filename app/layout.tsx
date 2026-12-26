import type { Metadata } from "next";
import "./globals.css";
import { ProgressProvider } from "@/components/Progress";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Kali Academy — Offensive Security Learning Path",
  description:
    "A hands-on, lab-based curriculum for learning penetration testing and defensive security, from foundations to web, network and mobile.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ProgressProvider>
          <Nav />
          {children}
          <footer className="footer">
            <div className="container">
              Kali Academy · For authorized, legal learning only. Test only systems you own or
              have written permission to test.
            </div>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
