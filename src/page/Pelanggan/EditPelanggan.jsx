import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const EditPelanggan = () => {
  const navigate = useNavigate();
  const { uuid } = useParams();

  const [nama, setNama] = useState("");
  const [noHp, setNoHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [gender, setGender] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [kartuId, setKartuId] = useState("");
  const [listKartu, setListKartu] = useState([]);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getPelangganByUUID();
    fetchKartu();
  }, []);

  const getPelangganByUUID = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`
      );

      const data = res.data.data;

      setNama(data.nama);
      setNoHp(data.no_hp);
      setAlamat(data.alamat);
      setGender(data.gender);
      setTglLahir(data.tgl_lahir);
      setKartuId(data.kartu_id);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const fetchKartu = async () => {
    try {
      const res = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/kartu`
      );
      setListKartu(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axiosInstance.put(
        `${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`,
        {
          nama,
          no_hp: noHp,
          alamat,
          kartu_id: kartuId,
          gender,
          tgl_lahir: tglLahir,
        }
      );

      navigate(-1);
    } catch (error) {
      console.log(error.response);

      const apiErrors = error.response?.data?.errors || [];
      if (apiErrors.length > 0) {
        const errorPerField = {};
        apiErrors.forEach((e) => {
          errorPerField[e.path] = e.msg;
        });
        setErrors(errorPerField);
      } else {
        setErrors({
          global: error.response?.data?.msg || "Gagal update",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-page">
      <div className="user-header">
        <h3>Edit Pelanggan</h3>
      </div>

      <form className="form-wrapper" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>Nama</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />
          {errors.nama && (
            <span style={{ color: "red" }}>{errors.nama}</span>
          )}
        </div>

        <div className="form-grid">
          <label>No HP</label>
          <input
            type="number"
            value={noHp}
            onChange={(e) => setNoHp(e.target.value)}
            required
          />
          {errors.no_hp && (
            <span style={{ color: "red" }}>{errors.no_hp}</span>
          )}
        </div>

        <div className="form-grid">
          <label>Alamat</label>
          <input
            type="text"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            required
          />
          {errors.alamat && (
            <span style={{ color: "red" }}>{errors.alamat}</span>
          )}
        </div>

        <div className="form-grid">
          <label>Kartu</label>
          <select
            value={kartuId}
            onChange={(e) => setKartuId(e.target.value)}
            required
          >
            <option value="">-- Pilih Kartu --</option>
            {listKartu.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
          {errors.kartu_id && (
            <span style={{ color: "red" }}>{errors.kartu_id}</span>
          )}
        </div>

        <div className="form-grid">
          <label>Gender</label>

          <label>
            <input
              type="radio"
              value="L"
              checked={gender === "L"}
              onChange={(e) => setGender(e.target.value)}
            />
            Laki-laki
          </label>

          <label>
            <input
              type="radio"
              value="P"
              checked={gender === "P"}
              onChange={(e) => setGender(e.target.value)}
            />
            Perempuan
          </label>

          {errors.gender && (
            <span style={{ color: "red" }}>{errors.gender}</span>
          )}
        </div>

        <div className="form-grid">
          <label>Tanggal Lahir</label>
          <input
            type="date"
            value={tglLahir}
            onChange={(e) => setTglLahir(e.target.value)}
            required
          />
          {errors.tgl_lahir && (
            <span style={{ color: "red" }}>{errors.tgl_lahir}</span>
          )}
        </div>

        {errors.global && (
          <p style={{ color: "red" }}>{errors.global}</p>
        )}

        <div className="btn-group">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-delete"
            disabled={loading}
          >
            Batal
          </button>

          <button
            type="submit"
            className="btn-tambah"
            disabled={loading}
          >
            {loading ? "Menyimpan..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPelanggan;