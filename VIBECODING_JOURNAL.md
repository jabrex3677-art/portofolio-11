# Jurnal Vibecoding - Ujian Praktik Akhir Semester
**Nama:** Muhammad Jibril  
**Project:** Web Portofolio Personal (SPA)  

## 1. Definisi Stack & Arsitektur
* **Framework Utama:** ReactJS (diinisialisasi menggunakan Vite) untuk membangun aplikasi Single Page Application (SPA).
* **Sistem Navigasi:** `react-router-dom` untuk mengatur perutean halaman secara client-side tanpa reload halaman.
* **Arsitektur Styling:** Menggunakan **CSS Modules** (`App.module.css`). Alasan memilih CSS Modules adalah untuk memisahkan logika komponen dan styling secara rapi, menghindari tabrakan nama class (class collision), serta mematuhi batasan ketentuan dilarang memakai Framework CSS luar.

## 2. Strategi Prompting
* **Prompt Perutean SPA:** *"Bantu saya membuat susunan routing SPA di React menggunakan react-router-dom untuk halaman Home, About, Project, dan Contact dengan layout navbar yang tetap solid."*
* **Prompt Logika Form & LocalStorage:** *"Bagaimana cara mengambil input form menggunakan useState di React, kemudian menyimpannya ke dalam array localStorage agar bisa dirender langsung sebagai daftar guestbook di samping form tersebut?"*

## 3. Log Problem Solving
* **Masalah (Bug):** Server Vite mengalami `500 Internal Server Error` saat melakukan reload file CSS eksternal secara global, menyebabkan browser menjadi full hitam pekat.
* **Solusi & Logika Pemecahan:** Masalah ini terjadi akibat kegagalan ekosistem Vite dalam membaca path atau adanya syntax error yang merusak gerbang render utama. Solusinya adalah mereset file `main.jsx` ke struktur clean standar React, lalu memigrasikan seluruh arsitektur style global ke dalam skema **CSS Modules** agar dibaca sebagai objek lokal oleh komponen React. Langkah ini memulihkan render halaman secara instan.