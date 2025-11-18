import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata = {
  title: 'EMI Portal Documentation',
  description: 'EMI Portal - Enterprise Banking Portal Documentation'
}

const banner = <Banner storageKey="nextra-banner">Nextra 4.0 is released 🎉</Banner>

const navbar = (
  <Navbar
    logo={<b>EMI Portal</b>}
  />
)

const footer = <Footer>MIT {new Date().getFullYear()} © EMI Portal Documentation.</Footer>

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          banner={banner}
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/your-org/emi-portal"
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
