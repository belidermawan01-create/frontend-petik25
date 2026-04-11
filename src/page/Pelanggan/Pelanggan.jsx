import { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";


const Pelanggan = () => {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getClients();
  }, []);

  const getClients = async () => {
    try {
      const result = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );
      console.log(clients);
      setClients(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  const filteredData = clients.filter((client) => {
    return client.nama?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // rumus
  // slice(mulai,selesai)

  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus");
    if (!msg) return;
    console.log(uuid);

    try {
      await axiosInstance.delete(`${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`);
      getClients();
    } catch (error) {
      console.log(error);
    }
  };

  

const handleEdit = (uuid) => {
  navigate(`/dashboard/pelanggan/edit/${uuid}`);
};
  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Pelanggan</h3>
        <NavLink to="/dashboard/pelanggan/add">Tambah Pelanggan</NavLink>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Gender</th>
              <th>No Hp</th>
              <th>Alamat</th>
              <th>Tanggal Lahir</th>
              <th>Kategori</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((client, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{client.nama}</td>
                <td>{client.gender}</td>
                <td>{client.no_hp}</td>
                <td>{client.alamat}</td>
                <td>{client.tgl_lahir}</td>
               

                <td>
                  <img src={client.url} alt="gambar" width={120} />
                </td>
                <td>
                
                  <button onClick={() => handleEdit(client.uuid)}>Edit</button>
                
                  <button onClick={() => handleDelete(client.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              className="btn-page"
              disabled={currentPage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Pelanggan;
