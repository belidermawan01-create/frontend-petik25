import { Component } from 'react';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import Profile from './Components/Profile/Profile';
import Customer from './Components/Customer/Customer';

function App() {
  
  return (
    <>
    <Customer h1={"Our Customer"}/>
    <Customer nama="Ucup" alamat={"depok"} membership={"Premium"}/>
    <Customer nama="Andre" alamat={"palembang"} membership={"Gold"}/>
    <Customer nama="Hanzallah" alamat={"Nganjuk"} membership={"Platinum"}/>
    <Customer nama="Kokom" alamat={"Bandung"} membership={"Non Member"}/>
      {/* <Header />
      <h1>To-do List :</h1>
      <ol align="left">
        <li>Mengerjakan Tugas front end</li>
        <li>Mempelajari tutorial react js</li>
        <li>Murojaah Juz 30</li>
      </ol>  */}
      {/* <Profile nama="Bangbel" alamat={"Palembang"} umur={18}/>
      <Profile nama="lebgnaB" alamat={"gnabmelaP"} umur={81}/>
      <img src="https://picsum.photos/400/250" alt="gambar" />
      <Footer nama="Kokom"/> */}
    </>
  );
}

export default App;
