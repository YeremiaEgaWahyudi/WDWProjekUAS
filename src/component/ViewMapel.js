import {
  Button,
  Col,
  Container,
  Row,
  Table,
  Modal,
  Form,
} from "react-bootstrap";
import { Link } from "react-router-dom"; // Pastikan Link diimpor
import "../App.css";
import { Component } from "react";

export default class ViewMapel extends Component {
  state = {
    mapel: [
      { id: 1, title: "Matematika" },
      { id: 2, title: "Bahasa Inggris" },
      { id: 3, title: "Konsep Pemrograman" },
    ],
    isEdit: false,
    editData: {
      id: "",
      title: "",
    },
    searchQuery: "",
    showAddModal: false,
    showEditModal: false,
  };

  handleDelete = (id) => {
    this.setState((prevState) => ({
      mapel: prevState.mapel.filter((subject) => subject.id !== id),
    }));
  };

  addSubject = (data) => {
    const id = this.state.mapel.length + 1;
    const newData = { id, title: data };
    this.setState({
      mapel: [...this.state.mapel, newData],
      showAddModal: false,
    });
  };

  updateSubject = () => {
    const { id, title } = this.state.editData;
    const newMapel = this.state.mapel.map((subject) =>
      subject.id === id ? { id, title } : subject
    );
    this.setState({
      mapel: newMapel,
      showEditModal: false,
      editData: { id: "", title: "" },
    });
  };

  openEditModal = (id, title) => {
    this.setState({
      showEditModal: true,
      editData: { id, title },
    });
  };

  closeEditModal = () => {
    this.setState({ showEditModal: false });
  };

  handleSearchChange = (e) => {
    this.setState({ searchQuery: e.target.value });
  };

  render() {
    const { mapel, searchQuery, showAddModal, showEditModal, editData } =
      this.state;

    const filteredMapel = mapel.filter((subject) =>
      subject.title.toLowerCase().includes(searchQuery.toLowerCase())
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
                  onClick={() => this.setState({ showAddModal: true })}>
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
                            NAMA MATA PELAJARAN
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
                    <tbody className="table-group-divider">
                      {filteredMapel.map((subject, index) => (
                        <tr key={subject.id}>
                          <td scope="row">
                            <span className="d-flex body_span_tabel_no">
                              {index + 1}
                            </span>
                          </td>
                          <td>{subject.title}</td>
                          <td>
                            <span className="d-flex body_span_tabel_no">
                              <Button
                                variant="warning"
                                className="btn btn-warning btn-sm"
                                onClick={() =>
                                  this.openEditModal(subject.id, subject.title)
                                }
                              >
                                Edit
                              </Button>
                              <Button
                                variant="danger"
                                className="btn btn-danger btn-sm ms-2"
                                onClick={() => this.handleDelete(subject.id)}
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

        {/* Modal for Adding Subject */}
        <Modal
          show={showAddModal}
          onHide={() => this.setState({ showAddModal: false })}
        >
          <Modal.Header closeButton>
            <Modal.Title>Tambah Mata Pelajaran</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formBasicTitle">
                <Form.Label>Nama Mata Pelajaran</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukkan nama mata pelajaran"
                  onChange={(e) =>
                    this.setState({ newSubjectTitle: e.target.value })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => this.setState({ showAddModal: false })}
            >
              Tutup
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                this.addSubject(this.state.newSubjectTitle);
                this.setState({ newSubjectTitle: "" }); // Clear input after adding
              }}
            >
              Tambah
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Modal for Editing Subject */}
        <Modal show={showEditModal} onHide={this.closeEditModal}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Mata Pelajaran</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group controlId="formBasicTitle">
                <Form.Label>Nama Mata Pelajaran</Form.Label>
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
            <Button variant="primary" onClick={this.updateSubject}>
              Simpan Perubahan
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}
