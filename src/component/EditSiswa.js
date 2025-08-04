import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditSiswa = ({ siswa, onEditSiswa }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    id: "",
    nisn: "",
    nama: "",
    kelas: "",
    jk: "",
    pass: "",
  });

  useEffect(() => {
    if (siswa && siswa.length > 0) {
      const currentSiswa = siswa.find((s) => s.id === parseInt(id));
      if (currentSiswa) {
        setFormState(currentSiswa);
      }
    }
  }, [id, siswa]);

  const handleChange = (event) => {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onEditSiswa(formState);
    navigate("/siswa"); // Kembali ke halaman view siswa setelah mengedit
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>NISN:</label>
        <input
          type="text"
          name="nisn"
          value={formState.nisn}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Nama:</label>
        <input
          type="text"
          name="nama"
          value={formState.nama}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Kelas:</label>
        <input
          type="text"
          name="kelas"
          value={formState.kelas}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Jenis Kelamin:</label>
        <input
          type="text"
          name="jk"
          value={formState.jk}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Password:</label>
        <input
          type="text"
          name="pass"
          value={formState.pass}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Save</button>
    </form>
  );
};

export default EditSiswa;