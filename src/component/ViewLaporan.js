import React, { useState } from "react";
import { Form, Button, Modal } from "react-bootstrap";

const dummyData = [
    { id: 1, name: "Ujian 1", score: 85 },
    { id: 2, name: "Ujian 2", score: 90 },
    { id: 3, name: "Ujian 3", score: 75 },
    { id: 4, name: "Ujian 1", score: 95 },
    { id: 5, name: "Ujian 2", score: 80 },
];

export default function ViewLaporan() {
    const [selectedExam, setSelectedExam] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const handleSelectChange = (event) => {
        setSelectedExam(event.target.value);
    };

    const handleFilterClick = () => {
        if (selectedExam) {
            const filtered = dummyData.filter(item => item.name === `Ujian ${selectedExam}`);
            setFilteredData(filtered);
        } else {
            setFilteredData(dummyData); // Display all data if no specific exam is selected
        }
        setShowModal(true); // Show modal after filtering
    };

    const handleCloseModal = () => {
        setShowModal(false); // Close the modal
    };

    return (
        <>
            <div className="dashboard">
                <div className="tes-dash d-flex">
                    <div>                
                        <div className="tab-analisis d-flex rounded-2">
                            <div className="group-menu-analisis">
                                <div className="head-analisis">
                                    <div>
                                        <span>Filter Nilai Ujian</span>
                                    </div>
                                </div>
                                <div className="garis"></div>
                                <div className="title-analisis">
                                    <div>
                                        <span>Ujian</span>
                                    </div>
                                </div>
                                <div className="d-flex gap-3 laporan">
                                    <div>
                                        <div className="menu-analisis d-flex">
                                            <Form.Select 
                                                aria-label="Select exam" 
                                                value={selectedExam} 
                                                onChange={handleSelectChange} 
                                                className="menu-analisis"
                                            >
                                                <option value="">Open this select menu</option>
                                                <option value="1">One</option>
                                                <option value="2">Two</option>
                                                <option value="3">Three</option>
                                            </Form.Select>
                                        </div>
                                    </div>
                                    <div className="filter-analisis">
                                        <div className="filterr">
                                            <Button onClick={handleFilterClick} className="filter-analisis d-flex">
                                               <span> Filter </span>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal for displaying filtered results */}
                        <Modal show={showModal} onHide={handleCloseModal}>
                            <Modal.Header closeButton>
                                <Modal.Title>Hasil Filter</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <ul>
                                    {filteredData.length > 0 ? (
                                        filteredData.map(item => (
                                            <li key={item.id}>
                                                {item.name} - Score: {item.score}
                                            </li>
                                        ))
                                    ) : (
                                        <li>No results found.</li>
                                    )}
                                </ul>
                            </Modal.Body>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={handleCloseModal}>
                                    Close
                                </Button>
                            </Modal.Footer>
                        </Modal>
                    </div>
                </div>
            </div>
        </>
    );
}