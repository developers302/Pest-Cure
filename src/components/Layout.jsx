import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import OurLocations from './OurLocations'
import WhatsAppFab from './WhatsAppFab'

export default function Layout() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip font-sans">
      <Header />
      <main>
        <Outlet />
      </main>
      <OurLocations />
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
