import "./globals.css";
import NextAuthProvider from "./providers/SessionProvider";

export const metadata = {
  title: "NoteSpace",
  description: "A simple notes app with Google/GitHub login",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NextAuthProvider>{children}</NextAuthProvider>
      </body>
    </html>
  );
}
