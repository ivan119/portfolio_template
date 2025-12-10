import './globals.css'
import Navbar from '../app/components/ui/navigation/Navbar'
import { Providers } from "./providers";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning={false}>
        <body className={inter.className}>
        <Providers>
            <Navbar />
            {children}
        </Providers>
        </body>
        </html>
    )
}