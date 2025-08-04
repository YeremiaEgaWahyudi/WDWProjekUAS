import { Button, Container, Table, Modal, Form } from "react-bootstrap";
import { Component } from "react";
import AddKelas from "./AddKelas"; // Assuming this is a separate component for adding classes
import EditKelas from "./EditKelas"; // Assuming this is a separate component for editing classes

export default class ViewKelas extends Component {
  state = {
    kelas: [
      { id: 1, title: "I D4 Teknik Informatika C" },
      { id: 2, title: "I D4 Sistem Pembangit Energi C" },
      { id: 3, title: "I D4 Sains Data Terapan B" },
    ],
    isEdit: false,
    editData: {
      id: "",
      title: "",
    },
    searchQuery: "",
    showAddModal: false, // State to control the add modal
  };

  handleDelete = (id) => {
    this.setState((prevState) => ({
      kelas: prevState.kelas.filter((kelas) => kelas.id !== id),
    }));
  };

  addKelas = (data) => {
    if (!data) {
      alert("Nama kelas tidak boleh kosong!");
      return;
    }
    const id = this.state.kelas.length + 1; // Change to UUID if necessary
    const newData = { id, title: data };
    this.setState({
      kelas: [...this.state.kelas, newData],
      showAddModal: false,
    });
  };

  updateKelas = () => {
    const { id, title } = this.state.editData;
    if (!title) {
      alert("Nama kelas tidak boleh kosong!");
      return;
    }
    const newKelas = this.state.kelas.map((kelas) =>
      kelas.id === id ? { id, title } : kelas
    );
    this.setState({
      kelas: newKelas,
      isEdit: false,
      editData: { id: "", title: "" },
    });
  };

  openEditModal = (id, title) => {
    this.setState({
      isEdit: true,
      editData: { id, title },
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

  handleSearchChange = (e) => {
    this.setState({ searchQuery: e.target.value });
  };

  render() {
    const { kelas, searchQuery, showAddModal, isEdit, editData } = this.state;

    const filteredKelas = kelas.filter((kelas) =>
      kelas.title.toLowerCase().includes(searchQuery.toLowerCase())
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
                  <div className="col">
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
                          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tab-mapel d-flex rounded-2">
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
                        <th scope="col" className="head_tabel_mapel w-75">
                          <span className="head_span_mapel d-flex">
                            NAMA KELAS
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
                    <tbody class="table-group-divider">
                      {filteredKelas.map((kelas, index) => (
                        <tr key={kelas.id}>
                          <td scope="row">
                            <span className="d-flex body_span_tabel_no">
                              {index + 1}
                            </span>
                          </td>
                          <td>{kelas.title}</td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              <Button
                                variant="warning"
                                className="btn btn-warning btn-sm"
                                onClick={() =>
                                  this.openEditModal(kelas.id, kelas.title)
                                }
                              >
                                Edit
                              </Button>
                              <Button
                                variant="danger"
                                className="btn btn-danger btn-sm ms-2"
                                onClick={() => this.handleDelete(kelas.id)}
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

        {/* Modal for Adding Class */}
        <Modal show={showAddModal} onHide={this.closeAddModal}>
          <Modal.Header closeButton>
            <Modal.Title>Tambah Kelas</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formBasicTitle">
                <Form.Label>Nama Kelas</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan nama kelas"
                  onChange={(e) =>
                    this.setState({ newKelasTitle: e.target.value })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={this.closeAddModal}>
              Tutup
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                this.addKelas(this.state.newKelasTitle);
                this.setState({ newKelasTitle: "" }); // Clear input after adding
              }}
            >
              Tambah
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Modal for Editing Class */}
        <Modal show={isEdit} onHide={this.closeEditModal}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Kelas</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formBasicTitle">
                <Form.Label>Nama Kelas</Form.Label>
                <Form.Control
                  type="text"
                  value={editData.title}
                  onChange={(e) =>
                    this.setState({
                      editData: { ...editData, title: e.target.value },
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
            <Button variant="primary" onClick={this.updateKelas}>
              Simpan Perubahan
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}
