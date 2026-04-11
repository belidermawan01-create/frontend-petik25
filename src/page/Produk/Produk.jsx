import axiosInstance from "../../utils/axiosInstance"
import { useEffect, useState } from "react";
import { Navigate, NavLink, useNavigate, useOutletContext } from "react-router-dom";


const Produk = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);


  const getCategories = async () => {
    try {
      const res = await axiosInstance.get(`${import.meta.env.VITE_API_URL}/jenis-produk`);
      setCategories(res.data.data);
      
    } catch (error) {
      console.log(error);
    }
  };

  const getProducts = async () => {
    try {
      const result = await axiosInstance.get(`${import.meta.env.VITE_API_URL}/produk`);
      console.log(products);
      setProducts(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = products.filter((products) => {
    return products.nama_barang?.toLowerCase().includes(search.toLowerCase());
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
      await axiosInstance.delete(`${import.meta.env.VITE_API_URL}/produk/${uuid}`);
      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (uuid) => {
  navigate(`/dashboard/produk/edit/${uuid}`);
};
  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Produk</h3>
        <NavLink to="/dashboard/produk/add">Tambah Produk</NavLink>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Barang</th>
              <th>Stok</th>
              <th>Min Stok</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((product, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{product.nama_barang}</td>
                <td>{product.stok}</td>
                <td>{product.min_stok}</td>
                <td>Rp.{product.harga.toLocaleString("id-ID")}</td>
                {/* <td>{categories[product.jenis_produk_id - 1].nama}</td> */}
                <td>{categories.find(c => c.id === product.jenis_produk_id)?.nama || "Tidak ada"}</td>
                <td>
                  <img src={product.url} alt="gambar" width={120} />
                </td>
                <td>
                  <button onClick={() => handleEdit(product.uuid)}>Edit</button>
                  <button onClick={() => handleDelete(product.uuid)}>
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

export default Produk;
