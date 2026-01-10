
function DaftarGuru ({jurus1, jurus2, jurus3, jurus4, daftar}){
    return(
        <div  align="left" style={{marginTop: 100,}}>
            <h2>{daftar}</h2>
            <ul>
                <li>Samsul Amirudin : {jurus1}</li>
                <li>Upe : {jurus2}</li>
                <li>Iskandar Zulkarnaen : {jurus3}</li>
                <li>Tanzil Romadon : {jurus4}</li>
            </ul>
          
        </div>
        
    )
}

export default DaftarGuru;