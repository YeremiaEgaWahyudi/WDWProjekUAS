import React, { Component } from "react";
import { Modal, Button, Form } from "react-bootstrap";

class AddSiswa extends Component {
  state = {
    nisn: "",
    nama: "",
    kelas: "",
    jk: "",
    pass: "",
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = () => {
    this.props.add(this.state);
    this.setState({
      nisn: "",
      nama: "",
      kelas: "",
      jk: "",
      pass: "",
    });
    this.props.close();
  };

  render() {
    return (
      <Modal show={this.props.show} onHide={this.props.close}>
        <Modal.Header closeButton>
          <Modal.Title>Tambah Siswa</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formNISN">
              <Form.Label>NISN</Form.Label>
              <Form.Control
                type="text"
                name="nisn"
                value={this.state.nisn}
                onChange={this.handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formNama">
              <Form.Label>Nama</Form.Label>
              <Form.Control
                type="text"
                name="nama"
                value={this.state.nama}
                onChange={this.handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formKelas">
              <Form.Label>Kelas</Form.Label>
              <Form.Control
                type="text"
                name="kelas"
                value={this.state.kelas}
                onChange={this.handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formJK">
              <Form.Label>Jenis Kelamin</Form.Label>
              <Form.Control
                type="text"
                name="jk"
                value={this.state.jk}
                onChange={this.handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formPass">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="pass"
                value={this.state.pass}
                onChange={this.handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={this.props.close}>
            Close
          </Button>
          <Button variant="primary" onClick={this.handleSubmit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }
}

export default AddSiswa;