import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import OpenTrip from './pages/packages/OpenTrip';
import PrivateDerawan from './pages/packages/PrivateDerawan';
import PrivateMaratua from './pages/packages/PrivateMaratua';
import SpeedBoat from './pages/services/SpeedBoat';
import CarRental from './pages/services/CarRental';
import Cottage from './pages/services/Cottage';
import Resort from './pages/services/Resort';
import About from './pages/info/About';
import Explore from './pages/info/Explore';
import Transportation from './pages/info/Transportation';
import Story from './pages/info/Story';
import Reservation from './pages/info/Reservation';

function App() {
    return (
        <div className="app">
            <ScrollToTop />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />

                {/* Paket Wisata Routes */}
                <Route path="/paket/open-trip-3d2n" element={<OpenTrip packageId="open-trip-3d2n" />} />
                <Route path="/paket/open-trip-4d3n" element={<OpenTrip packageId="open-trip-4d3n" />} />
                <Route path="/paket/private-standart" element={<PrivateDerawan cottageId="private-standart" />} />
                <Route path="/paket/private-reza" element={<PrivateDerawan cottageId="private-reza" />} />
                <Route path="/paket/private-alfit" element={<PrivateDerawan cottageId="private-alfit" />} />
                <Route path="/paket/maratua-paradise" element={<PrivateMaratua resortId="maratua-paradise" />} />
                <Route path="/paket/arasatu-maratua" element={<PrivateMaratua resortId="arasatu-maratua" />} />

                {/* Layanan Routes */}
                <Route path="/layanan/speedboat" element={<SpeedBoat />} />
                <Route path="/layanan/reguler-boat" element={<SpeedBoat reguler />} />
                <Route path="/layanan/mobil" element={<CarRental />} />
                <Route path="/layanan/cottage" element={<Cottage />} />
                <Route path="/layanan/resort" element={<Resort />} />

                {/* Info Routes */}
                <Route path="/tentang" element={<About />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/rute" element={<Transportation />} />
                <Route path="/story" element={<Story />} />
                <Route path="/reservasi" element={<Reservation />} />
            </Routes>
            <Footer />
            <WhatsAppButton />
        </div>
    );
}

export default App;
