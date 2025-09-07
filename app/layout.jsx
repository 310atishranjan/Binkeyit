import "../src/index.css";
import ClientShell from "./ClientShell";

export const metadata = {
  title: "Binkeyit",
  description: "Next.js storefront",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientShell>
          {children}
        </ClientShell>
      </body>
    </html>
  );
}

