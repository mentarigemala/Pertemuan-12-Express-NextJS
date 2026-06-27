import { Request, Response } from "express";
import pool from "../config/database";

export const getMahasiswa = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query("SELECT * FROM mahasiswa ORDER BY id ASC");

res.json({
  message: "Berhasil mengambil data mahasiswa",
  data: rows,
});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data mahasiswa" });
  }
};

export const createMahasiswa = async (req: Request, res: Response) => {
  try {
    const { nim, nama, prodi, angkatan } = req.body;

    await pool.query(
      "INSERT INTO mahasiswa (nim, nama, prodi, angkatan) VALUES (?, ?, ?, ?)",
      [nim, nama, prodi, angkatan]
    );

    res.status(201).json({
      message: "Data mahasiswa berhasil ditambahkan",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal menambahkan data mahasiswa",
    });
  }
};

export const updateMahasiswa = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nim, nama, prodi, angkatan } = req.body;

    await pool.query(
      "UPDATE mahasiswa SET nim=?, nama=?, prodi=?, angkatan=? WHERE id=?",
      [nim, nama, prodi, angkatan, id]
    );

    res.json({
      message: "Data mahasiswa berhasil diperbarui",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal memperbarui data mahasiswa",
    });
  }
};

export const deleteMahasiswa = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM mahasiswa WHERE id=?", [id]);

    res.json({
      message: "Data mahasiswa berhasil dihapus",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal menghapus data mahasiswa",
    });
  }
};