function Customer({nama, alamat, membership, h1}) {
    const klikk = () => {
        alert("ak di Klick")
    }
    return(
        <div>
            <h1>{h1}</h1>
            <ul>
                <li>Nama : {nama}</li>
                <li>Alama : {alamat}</li>
                <li>Mebership : {membership}</li>
            </ul>
            <button onClick={klikk} style={{border: "none", backgroundColor: "white"}}><b>Detail</b></button>

            
        </div>
    );
}

export default Customer;

