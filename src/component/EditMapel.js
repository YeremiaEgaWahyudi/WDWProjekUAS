import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const EditMapel = ({ edit, close, change, data, update }) => {
    return (
        <Modal show={edit} onHide={close}>
            <Modal.Header closeButton>
                <Modal.Title>Edit Mata Pelajaran</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <input
                    type="text"
                    value={data.title}
                    onChange={change}
                    className="form-control"
                />
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={close}>
                    Tutup
                </Button>
                <Button variant="primary" onClick={update}>
                    Simpan Perubahan
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default EditMapel;