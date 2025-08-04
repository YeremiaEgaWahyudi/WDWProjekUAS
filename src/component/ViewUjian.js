import React, { Component } from "react";
import { Button, Container, Table, Modal, Form } from "react-bootstrap";

export default class ViewUjian extends Component {
  state = {
    ujian: [
      {
        id: 1,
        ujian: "Ujian Tengah Semester (UTS)",
        pelajaran: "Matematika",
        kelas: "D4 IT C",
        jmlsoal: 20,
      },
      {
        id: 2,
        ujian: "Ujian Tengah Semester (UTS)",
        pelajaran: "Konsep Pemrograman",
        kelas: "D4 IT C",
        jmlsoal: 20,
      },
      {
        id: 3,
        ujian: "Ujian Tengah Semester (UTS)",
        pelajaran: "Workshop Desain Web",
        kelas: "D4 IT C",
        jmlsoal: 20,
      },
    ],
    showAddPopup: false,
    showEditPopup: false,
    currentUjian: null,
    newUjian: { ujian: "", pelajaran: "", kelas: "", jmlsoal: "" },
  };

  handleDelete = (id) => {
    this.setState((prevState) => ({
      ujian: prevState.ujian.filter((ujian) => ujian.id !== id),
    }));
  };

  toggleAddPopup = () => {
    this.setState({
      showAddPopup: !this.state.showAddPopup,
      newUjian: { ujian: "", pelajaran: "", kelas: "", jmlsoal: "" },
    });
  };

  toggleEditPopup = (ujian) => {
    this.setState({
      showEditPopup: !this.state.showEditPopup,
      currentUjian: ujian,
      newUjian: { ...ujian },
    });
  };

  handleAddUjian = () => {
    const { ujian, newUjian } = this.state;
    if (
      !newUjian.ujian ||
      !newUjian.pelajaran ||
      !newUjian.kelas ||
      !newUjian.jmlsoal
    ) {
      alert("Semua field harus diisi!");
      return;
    }
    this.setState({
      ujian: [
        ...ujian,
        { ...newUjian, id: ujian.length ? ujian[ujian.length - 1].id + 1 : 1 },
      ],
      showAddPopup: false,
    });
  };

  handleEditUjian = () => {
    const { ujian, newUjian } = this.state;
    this.setState({
      ujian: ujian.map((item) => (item.id === newUjian.id ? newUjian : item)),
      showEditPopup: false,
      currentUjian: null,
    });
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      newUjian: { ...prevState.newUjian, [name]: value },
    }));
  };

  render() {
    const { ujian, showAddPopup, showEditPopup, newUjian } = this.state;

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
                      onClick={this.toggleAddPopup}
                    >
                      Tambah
                    </Button>
                  </div>
                </div>
              </div>
              <div className="tab-mapel rounded-2">
                <div className="tabel-mapel table-responsive table-scrollable">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          className="head_tabel_mapel rounded-start-3"
                        >
                          <span className="head_span_mapel d-flex">NO</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">UJIAN</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">
                            PELAJARAN
                          </span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">KELAS</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">
                            JUMLAH SOAL
                          </span>
                        </th>
                        <th
                          scope="col"
                          className="head_tabel_mapel rounded-end-3"
                        >
                          <span className="head_span_mapel d-flex">ACTION</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ujian.map((ujian, index) => (
                        <tr key={ujian.id}>
                          <th scope="row"><span className="d-flex body_span_tabel_no">{index + 1}</span></th>
                          <td>{ujian.ujian}</td>
                          <td>{ujian.pelajaran}</td>
                          <td>{ujian.kelas}</td>
                          <td><span className="d-flex body_span_tabel_no">{ujian.jmlsoal}</span></td>
                          <td>
                          <span className="d-flex body_span_tabel_no">
                            <Button
                              variant="warning"
                              className="btn btn-warning btn-sm"
                              onClick={() => this.toggleEditPopup(ujian)}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="danger"
                              className="btn btn-danger btn-sm ms-2"
                              onClick={() => this.handleDelete(ujian.id)}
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

        {/* Pop-Up Tambah Ujian */}
        <Modal show={showAddPopup} onHide={this.toggleAddPopup}>
          <Modal.Header closeButton>
            <Modal.Title>Tambah Ujian</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formUjian">
                <Form.Label>Nama Ujian</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan Nama Ujian"
                  name="ujian"
                  value={newUjian.ujian}
                  onChange={this.handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formPelajaran">
                <Form.Label>Pelajaran</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan Pelajaran"
                  name="pelajaran"
                  value={newUjian.pelajaran}
                  onChange={this.handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formKelas">
                <Form.Label>Kelas</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan Kelas"
                  name="kelas"
                  value={newUjian.kelas}
                  onChange={this.handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formJumlahSoal">
                <Form.Label>Jumlah Soal</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Masukkan Jumlah Soal"
                  name="jmlsoal"
                  value={newUjian.jmlsoal}
                  onChange={this.handleChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={this.toggleAddPopup}>
              Tutup
            </Button>
            <Button variant="primary" onClick={this.handleAddUjian}>
              Tambah
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Pop-Up Edit Ujian */}
        <Modal show={showEditPopup} onHide={() => this.toggleEditPopup(null)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Ujian</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formUjian">
                <Form.Label>Nama Ujian</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan Nama Ujian"
                  name="ujian"
                  value={newUjian.ujian}
                  onChange={this.handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formPelajaran">
                <Form.Label>Pelajaran</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan Pelajaran"
                  name="pelajaran"
                  value={newUjian.pelajaran}
                  onChange={this.handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formKelas">
                <Form.Label>Kelas</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan Kelas"
                  name="kelas"
                  value={newUjian.kelas}
                  onChange={this.handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formJumlahSoal">
                <Form.Label>Jumlah Soal</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Masukkan Jumlah Soal"
                  name="jmlsoal"
                  value={newUjian.jmlsoal}
                  onChange={this.handleChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => this.toggleEditPopup(null)}
            >
              Tutup
            </Button>
            <Button variant="primary" onClick={this.handleEditUjian}>
              Simpan Perubahan
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}
