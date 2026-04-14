import { Route, Routes } from 'react-router-dom';
import './App.css'
import MyNavbar from './components/MyNavbar/MyNavbar';
import Sidebar from './components/Sidebar/Sidebar';
import Kategori from './page/Kategori/Kategori';
import DashboardLayout from './page/DashboardLayout/DashboardLayout';
import AddKategori from "./page/Kategori/AddKategori"
import Produk from './page/Produk/Produk';
import Pesanan from './page/Pesanan/Pesanan';
import Pelanggan from './page/Pelanggan/Pelanggan';
import AddPelanggan from './page/Pelanggan/AddPelanggan';
import Kartu from './page/Kartu/Kartu';
import Users from './page/Users/Users';
import History from './page/History/History';
import EditKategori from './page/Kategori/EditKategori';
import AddProduk from './page/Produk/AddProduk';
import Dashboard from './page/Dashboard/Dashboard';
import AddUser from './page/Users/AddUser';
import Login from './page/Login/Login';
import HalamanUtama from './page/HalamanUtama/HalamanUtama';
import EditPesanan from './page/Pesanan/EditPesanan';
import EditPelanggan from './page/Pelanggan/EditPelanggan';
import EditProduk from './page/Produk/EditProduk';
import EditKartu from './page/Kartu/EditKartu';
import Pembayaran from './page/Pembayaran/Pembayaran';
function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<HalamanUtama /> }/>
      <Route path='/login' element={<Login/>}/>
      <Route path="pembayaran" element={<Pembayaran />} />


      <Route path='/dashboard' element={<DashboardLayout /> }>
      <Route index element={<Dashboard/>}/>

      {/*Pesanan*/}
      <Route path='/dashboard/pesanan' element={<Pesanan/> }/>
      <Route path="/dashboard/pesanan/edit/:uuid" element={<EditPesanan />} />

      {/*Produk*/}
      <Route path='/dashboard/produk' element={<Produk /> }/>
      <Route path='/dashboard/produk/add' element={<AddProduk/> }/>
      <Route path="/dashboard/produk/edit/:uuid" element={<EditProduk />} />

      {/*Jenis Produk*/}
      <Route path='/dashboard/kategori' element={<Kategori /> }/>
      <Route path='/dashboard/kategori/add' element={<AddKategori /> }/>
      <Route path='/dashboard/kategori/edit/:uuid' element={<EditKategori /> }/>

      {/*Pelanggan*/}
      <Route path='/dashboard/pelanggan' element={<Pelanggan /> }/>
      <Route path='/dashboard/Pelanggan/add' element={<AddPelanggan />}/>
      <Route path="/dashboard/pelanggan/edit/:uuid" element={<EditPelanggan />} />

      {/*Kartu*/}
      <Route path='/dashboard/kartu' element={<Kartu /> }/>
      <Route path="/dashboard/kartu/edit/:uuid" element={<EditKartu />} />

      {/*Users*/}
      <Route path='/dashboard/users' element={<Users /> }/>
      <Route path='/dashboard/users/add' element={<AddUser /> }/>

      {/*History*/}
      <Route path='/dashboard/history' element={<History /> }/>
      
      </Route>
    </Routes>
    </>
  )
}

export default App;
