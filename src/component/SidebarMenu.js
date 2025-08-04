import React from "react";
import head from "../assets/images/icon_head_sidebar.png";
import dashboard from "../assets/images/icon_dashboard_sidebar.png";
import mapel from "../assets/images/icon_mapel_sidebar.png";
import kelas from "../assets/images/icon_kelas_sidebar.png";
import siswa from "../assets/images/icon_siswa_sideebar.png";
import ujian from "../assets/images/icon_ujian_sidebar.png";
import sesi from "../assets/images/icon_sesi_sidebar.png";
import analisi from "../assets/images/icon_analisinilai_sidebar.png";
import { Link } from "react-router-dom";

export default function SidebarMenu() {
    return (
        <>
            <div className="sidebar">
                <div className="d-flex justify-content-between min-vh-100 menu_sidebar flex-column">
                    <div>
                        <a
                            className="text-decoration-none ms-0 d-flex align-items-center d-none d-sm-inline menu_sidebar_head"
                        >
                            <img src={head} className="image_head" />
                            <span>UJIAN ONLINE</span>
                        </a>
                        <hr className="text-white d-none d-sm-block"></hr>
                        <ul className="nav nav-pills flex-column">
                            <li className="nav-item my-1">
                                <img src={dashboard} className="image_anak" />
                                <Link to="/dashboard" className="menu_sidebar_anak">
                                    <span className="ms-0">Dashboard</span>
                                </Link>
                            </li>
                            <hr className="text-white d-none d-sm-block"></hr>
                            <li className="nav-item my-1">
                                <Link to="/mapel" className="menu_sidebar_anak">
                                    <img src={mapel} className="image_anak" />
                                    <span className="ms-0">Mata Pelajaran</span>
                                </Link>
                            </li>
                            <li className="nav-item my-1">
                                <Link to="/kelas" className="menu_sidebar_anak" aria-current="page">
                                    <img src={kelas} className="image_anak" />
                                    <span className="ms-0">Kelas</span>
                                </Link>
                            </li>
                            <li className="nav-item my-1">
                                <Link to="/siswa" className="menu_sidebar_anak" aria-current="page">
                                    <img src={siswa} className="image_anak" />
                                    <span className="ms-0">Siswa</span>
                                </Link>
                            </li>
                            <hr className="text-white d-none d-sm-block"></hr>
                            <li className="nav-item my-1">
                                <Link to="/ujian" className="menu_sidebar_anak" aria-current="page">
                                    <img src={ujian} className="image_anak" />
                                    <span className="ms-0">Ujian</span>
                                </Link>
                            </li>
                            <li className="nav-item my-1">
                                <Link to="/sesi-ujian" className="menu_sidebar_anak" aria-current="page">
                                    <img src={sesi} className="image_anak" />
                                    <span className="ms-0">Sesi Ujian</span>
                                </Link>
                            </li>
                            <hr className="text-white d-none d-sm-block"></hr>
                            <li className="nav-item my-1">
                                <Link to="/laporan-nilai" className="menu_sidebar_anak" aria-current="page">
                                    <img src={analisi} className="image_anak" />
                                    <span className="ms-0">Laporan Nilai</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Tambahkan bagian profil dan logout di sini */}
                    <div className="profile-section text-center mt-auto">
                        <hr className="text-white d-none d-sm-block" />
                        <div className="d-flex flex-column align-items-center">
                            <div className="d-flex user">
                            {/* Gunakan ikon Bootstrap */}
                            <div
                                className="bi bi-person-circle"
                                style={{
                                    fontSize: "2rem",
                                    color: "white",
                                }}
                            ></div>
                            <span className="text-white mt-2">Admin</span>
                            </div>
                            <Link
                                to="/" // Ganti ke halaman logout atau login
                                className="btn btn-danger mt-2"
                                style={{ display: "flex", alignItems: "center", gap: "8px" }}
                            >
                                <i className="bi bi-box-arrow-right"></i> {/* Ikon logout */}
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
