import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "700"],
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["400", "600"],
})

export const metadata: Metadata = {
  title: "ParentingWithTumi - Parenting with Confidence, Connection, and Calm",
  description:
    "Guiding you through every stage of your parenting journey with empathy and proven strategies. Transform your parenting approach with expert coaching.",
  keywords: "parenting coach, parent coaching, parenting guidance, family connection, parenting strategies",
  openGraph: {
    title: "ParentingWithTumi - Expert Parent Coaching",
    description: "Transform your parenting journey with confidence, connection, and calm",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} antialiased`}>
      <body className="font-sans">
       {children}
      </body>
    </html>
  )
}


// import { Inter } from 'next/font/google'
// import './globals.css'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata = {
//   title: 'ParentingWithTumi',
//   description: 'Empowering parents to build stronger, more connected families',
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <Layout>{children}</Layout>
//       </body>
//     </html>
//   )
// }