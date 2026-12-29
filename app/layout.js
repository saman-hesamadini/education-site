import { Toaster } from "react-hot-toast";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "سام‌لرن | آموزش آنلاین",
  description: "سام‌لرن، پلتفرم آموزش و یادگیری آنلاین",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={`h-full antialiased`}>
      <body>
        <AuthProvider>
          <CartProvider>
            {children}
            <Toaster position="top-center" richColors />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
