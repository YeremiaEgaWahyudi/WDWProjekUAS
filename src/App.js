import "./App.css";
import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import { Route, Routes } from "react-router-dom";
import Mapel from "./pages/mapel";
import AddPelajaran from "./component/AddPelajaran";
import Kelas from "./pages/kelas";
import Siswa from "./pages/siswa";
import Ujian from "./pages/ujian";
import SesiUjian from "./pages/sesiujian";
import LaporanNilai from "./pages/laporannilai";
import AddKelas from "./component/AddKelas";
import AddSiswa from "./component/AddSiswa";

class App extends Component {
  render() {
  return (
      <Routes>
        <Route path="/" element={<LoginPage />}></Route>
        <Route path="/dashboard" element={<HomePage />}></Route>
        <Route path="/mapel" element={<Mapel />}></Route>
        <Route path="/mapel/add-pelajaran" element={<AddPelajaran />}></Route>
        <Route path="/kelas" element={<Kelas />}></Route>
        <Route path="/kelas/add-kelas" element={<AddKelas />}></Route>
        <Route path="/siswa" element={<Siswa />}></Route>
        <Route path="/siswa/add-siswa" element={<AddSiswa />}></Route>
        <Route path="/ujian" element={<Ujian />}></Route>
        <Route path="/sesi-ujian" element={<SesiUjian />}></Route>
        <Route path="/laporan-nilai" element={<LaporanNilai />}></Route>
      </Routes>
  );
}
}

export default App;
