import { Component } from "react";
import { Button, Table, Modal, Form } from "react-bootstrap";
import "../App.css"; // Ensure you have the necessary styles in this file

export default class ViewSiswa extends Component {
  state = {
    siswa: [
      {
        id: 1,
        nisn: 3124600067,
        nama: "Yeremia Ega Wahyudi",
        kelas: "I D4 IT C",
        jk: "Laki-Laki",
        pass: "Yere@ganteng",
      },
      {
        id: 2,
        nisn: 3124600080,
        nama: "Aku Ganteng",
        kelas: "I D4 SDT B",
        jk: "Perempuan",
        pass: "Aselole@321",
      },
      {
        id: 3,
        nisn: 3124600102,
        nama: "Entah Siapa",
        kelas: "I D4 SPE A",
        jk: "Laki-Laki",
        pass: "Biyuh@1234",
      },
      // Add more entries to test scrolling
      {
        id: 4,
        nisn: 3124600103,
        nama: "Budi Santoso",
        kelas: "I D4 IT A",
        jk: "Laki-Laki",
        pass: "Budi@1234",
      },
      {
        id: 5,
        nisn: 3124600104,
        nama: "Siti Aminah",
        kelas: "I D4 SDT C",
        jk: "Perempuan",
        pass: "Siti@5678",
      },
      {
        id: 6,
        nisn: 3124600105,
        nama: "Andi Setiawan",
        kelas: "I D4 SPE B",
        jk: "Laki-Laki",
        pass: "Andi@9101",
      },
    ],
    searchQuery: "",
    showModal: false,
    currentSiswa: null,
  };

  handleDelete = (id) => {
    this.setState((prevState) => ({
      siswa: prevState.siswa.filter((siswa) => siswa.id !== id),
    }));
  };

  handleSearchChange = (e) => {
    this.setState({ searchQuery: e.target.value });
  };

  handleShowModal = (siswa = null) => {
    this.setState({ showModal: true, currentSiswa: siswa });
  };

  handleCloseModal = () => {
    this.setState({ showModal: false, currentSiswa: null });
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      currentSiswa: {
        ...prevState.currentSiswa,
        [name]: value,
      },
    }));
  };

  handleSave = () => {
    const { siswa, currentSiswa } = this.state;
    if (currentSiswa.id) {
      // Edit data
      this.setState({
        siswa: siswa.map((s) => (s.id === currentSiswa.id ? currentSiswa : s)),
      });
    } else {
      // Tambah data
      this.setState({
        siswa: [
          ...siswa,
          { ...currentSiswa, id: siswa.length + 1 }, // Membuat ID
        ],
      });
    }
    this.handleCloseModal();
  };

  render() {
    const { siswa, searchQuery, showModal, currentSiswa } = this.state;

    const filteredSiswa = siswa.filter((siswa) =>
      siswa.nama.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <>
        <div className="dashboard">
          <div className="tes-dash d-flex">
            <div>
              <div className="d-flex aksi-atas gap-5">
                <div className="d-flex button-atas">
                  <div className="button-tambah d-flex">
                    <Button
                      className="btn btn-tambah"
                      onClick={() => this.handleShowModal()}
                    >
                      Tambah
                    </Button>
                  </div>
                </div>
                <div className="row search-bar d-flex">
                  <div className="col">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control search"
                        placeholder="masukkan kata kunci dan enter"
                        value={searchQuery}
                        onChange={this.handleSearchChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-mapel rounded-2">
                <div className="tabel-mapel table-responsive table-scrollable">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th scope="col" className="head_tabel_mapel rounded-start-3">
                          <span className="head_span_mapel d-flex">NO</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">NISN</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">NAMA</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">KELAS</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">JENIS KELAMIN</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">PASSWORD</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel rounded-end-3">
                          <span className="head_span_mapel d-flex">ACTION</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSiswa.map((siswa, index) => (
                        <tr key={siswa.id}>
                          <td scope="row">
                            <span className="d-flex body_span_tabel_no">{index + 1}</span>
                          </td>
                          <td>{siswa.nisn}</td>
                          <td>{siswa.nama}</td>
                          <td>{siswa.kelas}</td>
                          <td>{siswa.jk}</td>
                          <td>{siswa.pass}</td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              <Button
                                variant="warning"
                                className="btn btn-warning btn-sm"
                                onClick={() => this.handleShowModal(siswa)}
                              >
                                Edit
                              </Button>
                              <Button
                                variant="danger"
                                className="btn btn-danger btn-sm ms-2"
                                onClick={() => this.handleDelete(siswa.id)}
                              >
                                Delete
                              </Button>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal for Adding/Editing Siswa */}
        <Modal show={showModal} onHide={this.handleCloseModal}>
          <Modal.Header closeButton>
            <Modal.Title>
              {currentSiswa ? "Edit Siswa" : "Tambah Siswa"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formNisn">
                <Form.Label>NISN</Form.Label>
                <Form.Control
                  type="text"
                  name="nisn"
                  value={currentSiswa ? currentSiswa.nisn : ""}
                  onChange={this.handleChange}
                  placeholder="Masukkan NISN"
                />
              </Form.Group>
              <Form.Group controlId="formNama">
                <Form.Label>Nama</Form.Label>
                <Form.Control
                  type="text"
                  name="nama"
                  value={currentSiswa ? currentSiswa.nama : ""}
                  onChange={this.handleChange}
                  placeholder="Masukkan Nama"
                />
              </Form.Group>
              <Form.Group controlId="formKelas">
                <Form.Label>Kelas</Form.Label>
                <Form.Control
                  type="text"
                  name="kelas"
                  value={currentSiswa ? currentSiswa.kelas : ""}
                  onChange={this.handleChange}
                  placeholder="Masukkan Kelas"
                />
              </Form.Group>
              <Form.Group controlId="formJk">
                <Form.Label>Jenis Kelamin</Form.Label>
                <Form.Control
                  as="select"
                  name="jk"
                  value={currentSiswa ? currentSiswa.jk : ""}
                  onChange={this.handleChange}
                >
                  <option value="">Pilih Jenis Kelamin</option>
                  <option value="Laki-Laki">Laki-Laki</option>
                  <option value="Perempuan">Perempuan</option>
 </Form.Control>
              </Form.Group>
              <Form.Group controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="pass"
                  value={currentSiswa ? currentSiswa.pass : ""}
                  onChange={this.handleChange}
                  placeholder="Masukkan Password"
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={this.handleCloseModal}>
              Tutup
            </Button>
            <Button variant="primary" onClick={this.handleSave}>
              {currentSiswa ? "Simpan Perubahan" : "Tambah"}
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}