import "./Footer.css";

function Footer({ ftr, ftr1 }) {
  return (
    <footer className="footer">
      <p className="copyright">{ftr1}</p>

      <p className="contact">
        Informasi Kontak:
        <a href="mailto:Belidermawan01@gmail.com"> Belidermawan01@gmail.com</a> |
        <a href="tel:083840254611"> 0838-4025-4611</a>
      </p>
      <p className="links">
        <a href="#">Tentang Kami</a> |
        <a href="#">Kebijakan Privasi</a>
      </p>
    </footer>
  );
}

export default Footer;







// import "./Footer.css"

// function Footer({ftr, ftr1}) {
//     return(
//         <div align="center">
//             <footer className="footer"> 
//                 <p>{ftr1}</p>
//                 <p>Informasi Kontak: <a href="">Belidermawan01@gmail.com</a> |  
//                 <a href="">0838-4025-4611</a></p><p>
//                 <a href="">Tentang Kami</a> | 
//                 <a href="i">Kebijakan Privasi</a>
//                <span>Make with <b style={{ color: 'red' }}>&#10084;</b></span>
//                 </p>{ftr}
    
//     </footer>
//         </div>
//     )
// }

// export default Footer;