import React from 'react'
import Navbar from './components/header/Navbar.jsx'
import LandingPage from './components/content/ LandingPage.jsx'
import Footer from './components/footer/Footer.jsx'
import DaftarGuru from './components/content/DaftarGuru.jsx'
import Card from './components/card/Card.jsx'

function App() {
  return (
    <>
    <nav>

      <Navbar AlKautsar={"Al-Kautsar"} Home={"Home"} About={"About"} Portofolio={"Portofolio"} Contact={"Contact"} login={"Login"}/>
    </nav>
    <div>
      <LandingPage welcome={"Selamat Datang di Al - Kautsar"} sapa={"Tingkatkan Skill Anda Disini Dan Raih Juaramu"}/>
      
      <Card platinum="UST H. ISKANDAR ZULKARNAEN LC.MAG" Gold="UST H. RAJA MANGI MARISA LC.MAG" Silver="UST H. AMBO UPE ACEH LC.MAG"  button="Tentang Saya" />
      {/* <div>
        <DaftarGuru daftar="Daftar Guru Al-kautsar" jurus1={"Bahasa Inggris/arab"} jurus2={"Bahasa Inggris/arab"} jurus3={"Bahasa Inggris/arab" } jurus4={"Bahasa Inggris/arab"} />
      </div> */}
      
       <Footer
        ftr1="© 2026 Nama Perusahaan Anda. Hak Cipta Dilindungi."
      />
      </div>
    </>
  )
}

export default App
