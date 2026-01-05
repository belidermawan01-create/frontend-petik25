import './App.css'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Content from './components/Content/Content'
// import Card from './components/Content/Card'
import Card2 from './components/Card/Card2'

function App() {

  return (
    <>
     <Navbar/>
     {/* <h3>Daftar Pelanggan</h3>
     <Content nama="Beli Dermawan" membership="Platinum"/>
     <br />
     <Content nama="Budi" membership="Gold"/>
     <br />
     <Content nama="Kokom" membership="Silver"/>
     <h3>Yuk Berlanggan Membership</h3> */}
     <div className="card-wrapper">
      <Card2 
      title="Free"
      price={0}
      benefit1="Gratis tanpa biaya langganan"
      benefit2="Bisa melihat katalog & update terbaru"
      benefit3="Akses ke fitur utama"
      benefit4="Dukungan komunitas"
      Dukungan komunitas/>
      <Card2 
      title="Gold"
      price={10000}
      isPopular={true}
      benefit1="Prioritas layanan pelanggan"
      benefit2="Akses penuh terpilih"
      benefit3="Promo & diskon khusus member"
      benefit4="Dukungan komunitas di utamakan"
      Dukungan komunitas/>
      <Card2 
      title="Platinum"
      price={200000}
      benefit1="Akses penuh ke seluruh fitur premium"
      benefit2="Prioritas tertinggi support & layanan"
      benefit3="Penawaran ekslusif & early access"
      benefit4="Promo & diskon khusus member"
      Dukungan komunitas/>
     </div>


     {/* <Card platinum="platinum" Gold="Gold" Silver="Silver" p="al Advindvdy for a day" button="Purchase plan" $0="$0" month="/month" $150="$150" $180="$180"/> */}
     <Footer/>
    </>
  )
}

export default App
