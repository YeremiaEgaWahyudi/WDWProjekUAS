import { Component } from "react";
import { Button, Table, Modal, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

export default class ViewSesi extends Component {
  state = {
    sesi: [
      {
        id: 1,
        ujian:
          "Ujian Tengah Semester <br /> Kelas: 10A <br /> Mata Pelajaran: Matematika",
        ses: 2,
        siswa: 0,
        mulai: "2024-08-18T22:21:00",
        selesai: "2024-08-19T22:21:00",
      },
      {
        id: 2,
        ujian:
          "Ujian Tengah Semester <br /> Kelas: 10B <br /> Mata Pelajaran: Fisika",
        ses: 1,
        siswa: 5,
        mulai: "2024-08-18T22:21:00",
        selesai: "2024-08-19T22:21:00",
      },
    ],
    isEdit: false,
    editData: {
      id: "",
      ujian: "",
      ses: "",
      siswa: "",
      mulai: "",
      selesai: "",
    },
    showAddModal: false,
    newSessionData: {
      ujian: "",
      ses: "",
      siswa: "",
      mulai: "",
      selesai: "",
    },
    searchQuery: "",
    showModal: false,
    currentUjian: null,
  };

  handleDelete = (id) => {
    this.setState((prevState) => ({
      sesi: prevState.sesi.filter((sesi) => sesi.id !== id),
    }));
  };

  handleSearchChange = (e) => {
    this.setState({ searchQuery: e.target.value });
  };

  addSession = () => {
    const { newSessionData } = this.state;
    const id = this.state.sesi.length + 1; // Ganti dengan UUID jika perlu
    const newData = { id, ...newSessionData };
    this.setState((prevState) => ({
      sesi: [...prevState.sesi, newData],
      showAddModal: false,
      newSessionData: { ujian: "", ses: "", siswa: "", mulai: "", selesai: "" },
    }));
  };

  updateSession = () => {
    const { id, ujian, ses, siswa, mulai, selesai } = this.state.editData;
    const updatedSesi = this.state.sesi.map((sesi) =>
      sesi.id === id ? { id, ujian, ses, siswa, mulai, selesai } : sesi
    );
    this.setState({
      sesi: updatedSesi,
      isEdit: false,
      editData: {
        id: "",
        ujian: "",
        ses: "",
        siswa: "",
        mulai: "",
        selesai: "",
      },
    });
  };

  openEditModal = (sesi) => {
    this.setState({
      isEdit: true,
      editData: sesi,
    });
  };

  closeEditModal = () => {
    this.setState({ isEdit: false });
  };

  openAddModal = () => {
    this.setState({ showAddModal: true });
  };

  closeAddModal = () => {
    this.setState({ showAddModal: false });
  };

  render() {
    const {
      sesi,
      isEdit,
      editData,
      showAddModal,
      newSessionData,
      searchQuery,
    } = this.state;

    // Filter sesi based on searchQuery
    const filteredSesi = sesi.filter((sesi) =>
      sesi.ujian.toLowerCase().includes(searchQuery.toLowerCase())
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
                      onClick={this.openAddModal}
                    >
                      Tambah
                    </Button>
                  </div>
                </div>
                <div className="row search-bar d-flex">
                  <div className=" col">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control search"
                        placeholder="masukkan kata kunci dan enter"
                        value={searchQuery}
                        onChange={this.handleSearchChange}
                      />
                      <span className="icon-search rounded-end-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          fill="currentColor"
                          className="bi bi-search"
                          viewBox="0 0 16 16"
                        >
                          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a 1 1 0 0 0 1.414-1.414l-3.85-3.85a6.5 6.5 0 0 0 .001-1.398zM12.5 12.5a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 1 0v1a.5.5 0 0 1-.5.5z" />
                        </svg>
                      </span>
                    </div>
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
                          <span className="head_span_mapel d-flex">SESI</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">SISWA</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">MULAI</span>
                        </th>
                        <th scope="col" className="head_tabel_mapel">
                          <span className="head_span_mapel d-flex">
                            SELESAI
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
                      {filteredSesi.map((sesi, index) => (
                        <tr key={sesi.id}>
                          <td scope="row">
                            <span className="d-flex body_span_tabel_no">
                              {index + 1}
                            </span>
                          </td>
                          <td
                            dangerouslySetInnerHTML={{ __html: sesi.ujian }}
                          />
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              {sesi.ses}
                            </span>
                          </td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              {sesi.siswa}
                            </span>
                          </td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              {new Date(sesi.mulai).toLocaleString()}
                            </span>
                          </td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              {new Date(sesi.selesai).toLocaleString()}
                            </span>
                          </td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              <Button
                                variant="warning"
                                className="btn btn-warning btn-sm"
                                onClick={() => this.openEditModal(sesi)}
                              >
                                Edit
                              </Button>
                              <Button
                                variant="danger"
                                className="btn btn-danger btn-sm ms-2"
                                onClick={() => this.handleDelete(sesi.id)}
                              >
                                Hapus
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

        {/* Modal for Adding Session */}
        <Modal show={showAddModal} onHide={this.closeAddModal}>
          <Modal.Header closeButton>
            <Modal.Title>Tambah Sesi</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formBasicUjian">
                <Form.Label>Ujian</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Masukkan nama ujian, kelas, dan mata pelajaran"
                  value={newSessionData.ujian}
                  onChange={(e) =>
                    this.setState({
                      newSessionData: {
                        ...newSessionData,
                        ujian: e.target.value,
                      },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicSes">
                <Form.Label>Sesi</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Masukkan sesi"
                  value={newSessionData.ses}
                  onChange={(e) =>
                    this.setState({
                      newSessionData: {
                        ...newSessionData,
                        ses: e.target.value,
                      },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicSiswa">
                <Form.Label>Siswa</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Masukkan jumlah siswa"
                  value={newSessionData.siswa}
                  onChange={(e) =>
                    this.setState({
                      newSessionData: {
                        ...newSessionData,
                        siswa: e.target.value,
                      },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicMulai">
                <Form.Label>Mulai</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={newSessionData.mulai}
                  onChange={(e) =>
                    this.setState({
                      newSessionData: {
                        ...newSessionData,
                        mulai: e.target.value,
                      },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicSelesai">
                <Form.Label>Selesai</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={newSessionData.selesai}
                  onChange={(e) =>
                    this.setState({
                      newSessionData: {
                        ...newSessionData,
                        selesai: e.target.value,
                      },
                    })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={this.closeAddModal}>
              Tutup
            </Button>
            <Button variant="primary" onClick={this.addSession}>
              Tambah
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Modal for Editing Session */}
        <Modal show={isEdit} onHide={this.closeEditModal}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Sesi</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formBasicUjian">
                <Form.Label>Ujian</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={editData.ujian}
                  onChange={(e) =>
                    this.setState({
                      editData: { ...editData, ujian: e.target.value },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicSes">
                <Form.Label>Ses</Form.Label>
                <Form.Control
                  type="number"
                  value={editData.ses}
                  onChange={(e) =>
                    this.setState({
                      editData: { ...editData, ses: e.target.value },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicSiswa">
                <Form.Label>Siswa</Form.Label>
                <Form.Control
                  type="number"
                  value={editData.siswa}
                  onChange={(e) =>
                    this.setState({
                      editData: { ...editData, siswa: e.target.value },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicMulai">
                <Form.Label>Mulai</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={editData.mulai}
                  onChange={(e) =>
                    this.setState({
                      editData: { ...editData, mulai: e.target.value },
                    })
                  }
                />
              </Form.Group>
              <Form.Group controlId="formBasicSelesai">
                <Form.Label>Selesai</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={editData.selesai}
                  onChange={(e) =>
                    this.setState({
                      editData: { ...editData, selesai: e.target.value },
                    })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={this.closeEditModal}>
              Tutup
            </Button>
            <Button variant="primary" onClick={this.updateSession}>
              Simpan Perubahan
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}
