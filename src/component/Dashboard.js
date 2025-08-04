import React from "react";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "react-bootstrap";
import dashboard_kelas from "../assets/images/dashboard_kelas.png";
import dashboard_sesi from "../assets/images/dashboard_sesi.png";
import dashboard_siswa from "../assets/images/dashboard_siswa.png";
import dashboard_ujian from "../assets/images/dashboard_ujian.png";
import dashboard_mapel from "../assets/images/dashboard_mapel.png";
import dashboard_analisis from "../assets/images/dashboard_analisis.png";

const dashboardItems = [
  { src: dashboard_mapel, title: "Mata Pelajaran", path: "/mapel" },
  { src: dashboard_kelas, title: "Kelas", path: "/kelas" },
  { src: dashboard_siswa, title: "Siswa", path: "/siswa" },
  { src: dashboard_ujian, title: "Ujian", path: "/ujian" },
  { src: dashboard_sesi, title: "Sesi Ujian", path: "/sesi-ujian" },
  { src: dashboard_analisis, title: "Laporan Nilai", path: "/laporan-nilai" },
];

export default function Dashboard() {
  return (
    <>
      <div className="dashboard">
        <div className="tes-dashboard d-flex flex-column gap-3">
          <div className="text-dash">
            <h3>DASHBOARD UJIAN ONLINE</h3>
          </div>
          {dashboardItems.reduce((rows, item, index) => {
            if (index % 3 === 0) {
              rows.push([]);
            }
            rows[rows.length - 1].push(item);
            return rows;
          }, []).map((row, rowIndex) => (
            <div className="d-flex gap-3" key={rowIndex}>
              {row.map((item, itemIndex) => (
                <Link to={item.path} className="item-tes dashboard-link" key={itemIndex}>
                  <div className="d-flex">
                    <img
                      src={item.src}
                      alt=""
                      className="dashboard_image rounded-4"
                    />
                    <span className="tilte_dash d-flex">{item.title}</span>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}