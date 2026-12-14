import type { Metadata } from "next"
import { MotionConfig } from "framer-motion"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import SmoothScroll from "@/components/motion/SmoothScroll"
import { IntroProvider } from "@/components/motion/IntroProvider"

export const metadata: Metadata = {
  title: "Archit Kiran Kumar | Data Analyst & Data Engineer",
  description:
    "MS Computer Science at Boston University. Data analytics and data engineering for fintech: SQL, Python, Power BI, and AWS pipelines.",
  openGraph: {
    title: "Archit Kiran Kumar | Data Analyst & Data Engineer",
    description:
      "Data analytics and data engineering for fintech: SQL, Python, Power BI, and AWS pipelines.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // suppressHydrationWarning: browser extensions inject attributes on <html> before hydration
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <MotionConfig reducedMotion="user">
          <IntroProvider>
            <SmoothScroll>
              <Navbar />
              <main>{children}</main>
              <Footer />
            </SmoothScroll>
          </IntroProvider>
        </MotionConfig>
      </body>
    </html>
  )
}
