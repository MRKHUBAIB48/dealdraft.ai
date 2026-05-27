import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
// Notice the ../ below, which tells Next.js to look in the root folder!
import FloatingHelp from "./components/FloatingHelp";

export const metadata = {
  title: "DealDraft.ai | Academic Proposal Engine",
  description: "Advanced proposal generation for academic and technical research.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
        />
      </head>
      <body className="bg-[#f8fafc] text-slate-900 antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
        <FloatingHelp />
      </body>
    </html>
  );
}