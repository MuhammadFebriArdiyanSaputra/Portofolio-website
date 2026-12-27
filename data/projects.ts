export type ProjectLink = { label: string; href: string; download?: boolean };
export type Img = { src: string; alt: string; caption?: string; wide?: boolean };
export type Table = { caption: string; head: string[]; rows: string[][]; note?: string };

export type Category = "Data analyst" | "Full stack" | "Machine learning";
export type IconKey = "chart" | "file" | "scan" | "trend" | "cog";

export type Project = {
  slug: string;
  category: Category;
  icon: IconKey;
  short: string; // satu kalimat untuk kartu di halaman utama
  stat: { value: string; label: string };
  cover: Img[]; // 0 sampai 2 gambar untuk kartu

  title: string;
  summary: string;
  role: string;
  problem: string;
  did: string[];
  result: string[];
  limits?: string;
  recommendations?: string[];
  stack: string[];
  links: ProjectLink[];
  images?: Img[];
  table?: Table;
  featured?: boolean;
};

const raw: Omit<Project, "category" | "icon" | "short" | "stat" | "cover">[] = [
  {
    slug: "analisis-ketenagakerjaan-lampung",
    title: "Analisis Ketenagakerjaan Provinsi Lampung 2022 sampai 2024",
    summary:
      "Dashboard Looker Studio dan laporan 28 pertanyaan dari buku data ketenagakerjaan Disnaker Provinsi Lampung, dikerjakan saat magang di Bidang Perencanaan.",
    role: "Proyek individu saat magang. Hasilnya saya presentasikan kepada pegawai dan Kepala Bidang Perencanaan sebagai penilaian kemampuan analisis.",
    problem:
      "Data ketenagakerjaan tersebar di banyak tabel dan kategori dalam satu buku PDF, sehingga sulit dibandingkan antar tahun dan antar topik.",
    did: [
      "Menyalin data tabel dari buku data Disnaker (posisi 31 Januari 2025) secara manual ke 7 file Excel, dikelompokkan per kategori (TPAK, TPT, AK, PMI, dan lainnya)",
      "Memeriksa duplikat (tidak ditemukan) dan memperbaiki salah ketik, termasuk kesalahan satu digit yang dapat mengubah total hingga 10 kali lipat",
      "Membuat tabel pivot, dashboard di Looker Studio, dan laporan 28 pertanyaan beserta insight",
    ],
    result: [
      "Pengangguran: TPT turun dari 4,52% (2022) menjadi 4,19% (2024), tetapi jumlah penganggur naik tipis dari 207.965 menjadi 209.161 orang dan sekitar 69,1% pekerja berada di sektor informal. Penurunan TPT tidak otomatis berarti penyerapan kerja membaik.",
      "Gender: TPAK perempuan 54,58% dibanding 85,61% laki-laki (2024), dan TPT perempuan lebih tinggi selama tiga tahun. Perempuan mencakup sekitar 73% pekerja keluarga tak dibayar dan 73,7% PMI tercatat.",
      "Pendidikan: sekitar 54,5% penganggur lulusan SLTA. TPT SLTA Kejuruan (8,80%) lebih tinggi daripada SLTA Umum (6,17%), sehingga kesesuaian kompetensi dengan kebutuhan kerja perlu ditelaah.",
    ],
    limits:
      "Proses penyalinan data masih manual. Untuk proyek berikutnya saya berencana memakai Power Query atau Camelot untuk mengekstrak tabel PDF, lalu memeriksa hasilnya.",
    recommendations: [
      "Laporkan jumlah penganggur berdampingan dengan TPT. TPT turun dari 4,52% ke 4,19%, tetapi jumlah penganggur naik tipis (207.965 ke 209.161), sehingga TPT saja bisa memberi kesan perbaikan yang berlebihan.",
      "Perhatikan kualitas pekerjaan, bukan hanya penyerapan kerja. Sekitar 69,1% pekerja berada di sektor informal, jadi program perlu menyentuh perlindungan dan produktivitas pekerja informal.",
      "Telaah hambatan partisipasi kerja perempuan. TPAK perempuan 54,58% dibanding 85,61% laki-laki dan TPT perempuan lebih tinggi; perempuan juga sekitar 73% pekerja keluarga tak dibayar. Diperlukan data tambahan sebelum menyimpulkan penyebabnya.",
      "Sesuaikan pelatihan vokasi dengan kebutuhan pasar kerja. TPT lulusan SLTA Kejuruan (8,80%) lebih tinggi daripada SLTA Umum (6,17%), sehingga kesesuaian kompetensi dan permintaan tenaga kerja perlu ditelaah sebelum menambah program.",
    ],
    stack: ["Excel", "Pivot Table", "Looker Studio"],
    links: [
      { label: "Buka dashboard", href: "https://datastudio.google.com/reporting/c5a1fde9-1f64-47ad-8745-c3f4407b8c48" },
      { label: "Baca laporan (PDF)", href: "/laporan/ringkasan-ketenagakerjaan-lampung.pdf" },
    ],
    images: [
      { src: "/images/dashboard-Ketenagakerjaan.png", alt: "Dashboard ketenagakerjaan, halaman 1", caption: "Dashboard Looker Studio, halaman ringkasan" },
      { src: "/images/dashboard-ketenagakerjaan1.png", alt: "Dashboard ketenagakerjaan, halaman 2", caption: "Dashboard Looker Studio, kondisi ketenagakerjaan makro" },
    ],
    featured: true,
  },
  {
    slug: "deteksi-kerusakan-jalan-efficientdet",
    title: "Deteksi Kerusakan Jalan dengan EfficientDet (D0, D2, D3) pada RDD2022",
    summary:
      "Skripsi yang membandingkan tiga varian EfficientDet untuk mendeteksi lima kelas kerusakan jalan, dengan evaluasi akurasi, kecepatan, dan kompleksitas komputasi.",
    role: "Penelitian individu (skripsi). Kode sudah dipublikasikan di GitHub.",
    problem:
      "Pemeriksaan kerusakan jalan secara manual lambat. Saya ingin tahu varian EfficientDet mana yang paling seimbang antara akurasi dan beban komputasi, dan apakah arsitektur ini masih layak dibandingkan dengan YOLO.",
    did: [
      "Menyiapkan dataset RDD2022 sekunder dari Kaggle (6 negara, sekitar 37 ribu gambar, pembagian 70/15/15) dan menambah satu kelas buatan, D99 (other corruption)",
      "Melatih D0, D2, dan D3 dengan early stopping dan Stochastic Depth, memilih checkpoint terbaik berdasarkan validation loss",
      "Mengevaluasi mAP, F1, mIoU, FP/FN per kelas, latensi, FPS, parameter, dan FLOPs, lalu menganalisis kesalahan lewat confusion matrix",
    ],
    result: [
      "D2 adalah varian paling seimbang: mAP@0,50 naik dari 0,5160 (D0) menjadi 0,5660 dengan latensi 38,99 ms (25,6 FPS).",
      "D3 mengalami diminishing returns: mAP@0,50 sedikit turun ke 0,5583 walau beban komputasi melonjak ke 45,54 GFLOPs. D3 hanya unggul pada F1 global (0,5687).",
      "Kelas tersulit adalah D00 dan D20, karena retak memanjang sering tertukar dengan tepi pola retak buaya.",
    ],
    limits:
      "Data sekunder dari enam negara dengan cara pengambilan gambar berbeda (drone, motor, dashcam), jadi tidak mewakili jalan di Indonesia. Hanya D0 sampai D3 yang diuji dan belum dibandingkan langsung dengan YOLO. Penelitian berhenti di evaluasi model. Rencana berikutnya: dataset Indonesia dengan skripsi ini sebagai baseline, aplikasi web prediksi, serta EfficientDet D5 ke atas atau algoritma lain.",
    stack: ["Python", "EfficientDet", "RDD2022"],
    links: [
      { label: "Kode di GitHub", href: "https://github.com/MuhammadFebriArdiyanSaputra/EffDet-With-RDD2022" },
      { label: "Ringkasan skripsi", href: "/laporan/ringkasan-skripsi.pdf" },
    ],
    table: {
      caption: "Perbandingan tiga varian EfficientDet pada data uji",
      head: ["Metrik", "D0 (epoch 28)", "D2 (epoch 15)", "D3 (epoch 11)"],
      rows: [
        ["mAP@0,50", "0,5160", "0,5660", "0,5583"],
        ["mAP@0,50:0,95", "0,2442", "0,2671", "0,2621"],
        ["mAP@0,75", "0,1969", "0,2131", "0,2082"],
        ["Precision global", "0,5920", "0,5545", "0,5865"],
        ["Recall global", "0,4926", "0,5573", "0,5520"],
        ["F1 global", "0,5378", "0,5559", "0,5687"],
        ["mIoU global", "0,7556", "0,7522", "0,7547"],
        ["Latensi (ms)", "27,04 ± 0,63", "38,99 ± 1,82", "62,36 ± 0,52"],
        ["FPS", "37,0", "25,6", "16,0"],
        ["Parameter (juta)", "3,84", "8,02", "11,93"],
        ["FLOPs (G)", "4,41", "19,74", "45,54"],
      ],
      note: "Epoch menunjukkan checkpoint terbaik berdasarkan validation loss. Spesifikasi perangkat pengukuran latensi belum dicantumkan, jadi angka latensi sebaiknya dibaca sebagai perbandingan relatif antar varian.",
    },
    images: [
      { src: "/images/rdd2022-distribusi.webp", alt: "Distribusi gambar dan kelas per negara pada RDD2022", caption: "Distribusi data RDD2022 per negara dan kelas" },
      { src: "/images/rdd2022-contoh.webp", alt: "Contoh gambar RDD2022 dengan anotasi", caption: "Contoh gambar dan anotasi" },
      { src: "/images/effdet-d2-prediksi.webp", alt: "Ground truth (hijau) dan prediksi (merah) EfficientDet D2", caption: "Ground truth (hijau) dan prediksi D2 (merah)" },
      { src: "/images/effdet-d2-kurva-training.webp", alt: "Kurva training EfficientDet D2", caption: "Kurva training D2 (early stopping pada epoch 15)" },
    ],
    featured: true,
  },
  {
    slug: "sidora",
    title: "SIDORA, Sistem Informasi Dokumen Resmi Aplikasi",
    summary:
      "Aplikasi web tata naskah dinas elektronik (e-office) berbasis Laravel 10 dengan alur persetujuan berjenjang dan penomoran resmi berbasis regulasi Pergub Lampung. Proyek tim 3 orang, saya mengerjakan modul pegawai secara full stack.",
    role: "Proyek tim 3 orang. Saya mengembangkan Modul Pegawai (Full Stack) dan fitur tanda tangan digital/profil; anggota tim mengembangkan Modul Pimpinan dan Modul Admin. Skema database relasional dan alur verifikasi dirancang bersama.",
    problem:
      "Pengelolaan surat dinas manual rentan terselip, lambat dalam rantai verifikasi, dan kerap terhenti saat pejabat terkait sedang berdinas luar, sehingga dibutuhkan sistem tata naskah dinas elektronik yang aman, terstruktur, dan dapat diakses dari mana saja.",
    did: [
      "Mengembangkan Modul Pegawai secara full stack: perancangan CRUD naskah dinas, integrasi rich text editor Quill 2.0.2 untuk formatting surat resmi, serta pengamanan input dengan mews/purifier (XSS prevention)",
      "Membangun fleksibilitas kop naskah dinas dalam 2 format: kop standar instansi bawaan (keluar) dan kop dinamis lengkap (keluar_full) yang mencakup logo instansi kustom, alamat, kontak, email, dan situs resmi",
      "Mengimplementasikan alur rantai multi-penandatangan berjenjang: otomatis menyematkan tanda tangan digital pegawai pembuat serta menentukan daftar pimpinan verifikator sesuai hierarki seksi dan bidang",
      "Merancang sistem manajemen draft dan pemantauan status naskah dinas secara real-time yang terbagi dalam 4 tab: Semua, Menunggu, Disetujui, dan Ditolak (lengkap dengan catatan alasan penolakan dari pimpinan)",
      "Mengembangkan fitur registrasi surat masuk mandiri berbasis unggah berkas PDF serta menghubungkan alur penerimaan surat masuk eksternal yang didisposisikan oleh admin",
      "Membangun manajemen profil aparatur dengan fitur tanda tangan digital transparan (PNG) untuk e-signing dan integrasi pemotong foto profil 1:1 berbasis Cropper.js (rotasi dan zoom)",
      "Berkolaborasi merancang skema basis data relasional (users, surats, surat_penandatangan, disposis), hak akses peran (RoleMiddleware), dan alur persetujuan terintegrasi",
      "Memperketat keamanan alur surat: membatasi aksi persetujuan/penolakan dan akses berkas sesuai kepemilikan serta giliran penandatangan, serta membersihkan rute yatim",
      "Menyusun suite pengujian otomatis PHPUnit (14 Feature test & Unit test untuk alur surat, RBAC, penomoran otomatis, keamanan, dan pemeriksaan rute) serta pipeline CI GitHub Actions dengan MySQL 8.0 dan Laravel Pint",
    ],
    result: [
      "Alur siklus persuratan dinas berjalan penuh dari hulu ke hilir: penyusunan draft oleh pegawai, verifikasi sekuensial oleh pimpinan, penomoran resmi otomatis berbasis klasifikasi arsip oleh admin, hingga ekspor PDF A4 ber-QR Code.",
      "Menghilangkan hambatan birokrasi dan keterlambatan tanda tangan fisik saat pimpinan bertugas di luar kantor berkat validasi digital berbasis web.",
      "Keandalan alur, kontrol akses RBAC, dan keamanan rute terverifikasi otomatis melalui PHPUnit dan GitHub Actions CI pada setiap perubahan kode.",
    ],
    limits:
      "Pengembangan ke depan: penyediaan rute publik verifikasi naskah (/verify-surat/{id}) untuk validasi pemindaian QR Code pada dokumen fisik cetak, serta penambahan isolasi hak akses data antar-admin untuk surat masuk eksternal.",
    stack: [
      "Laravel 10",
      "PHP",
      "MySQL",
      "Quill 2",
      "Tailwind CSS",
      "Alpine.js",
      "DomPDF",
      "Cropper.js",
      "PHPUnit",
      "GitHub Actions",
    ],
    links: [{ label: "Kode di GitHub", href: "https://github.com/Aldoptma0704/SIDORA" }],
    images: [
      {
        src: "/images/sidora-dashboard-pegawai.png",
        alt: "Dashboard pegawai SIDORA",
        caption: "Modul Pegawai: Dashboard pemantauan surat masuk disposisi dan status verifikasi naskah (Draft, Menunggu, Disetujui, Ditolak)",
      },
      {
        src: "/images/sidora-buat-surat.png",
        alt: "Form penyusunan naskah dinas",
        caption: "Modul Pegawai: Penyusunan naskah dinas dengan editor Quill 2, pemilihan kop dinamis, dan konfigurasi rantai multi-penandatangan",
      },
      {
        src: "/images/sidora-dashboard-pimpinan.png",
        alt: "Dashboard pimpinan SIDORA",
        caption: "Modul Pimpinan: Antrean naskah dinas yang memerlukan persetujuan dan monitoring surat masuk",
      },
      {
        src: "/images/sidora-validasi-surat-pada-pimpinan.png",
        alt: "Lembar verifikasi dan validasi surat oleh pimpinan",
        caption: "Modul Pimpinan: Aksi persetujuan berantai, penolakan naskah disertai catatan koreksi, serta penyematan tanda tangan digital profil",
      },
      {
        src: "/images/sidora-dashboard-admin.png",
        alt: "Dashboard admin SIDORA",
        caption: "Modul Admin: Rekapitulasi statistik persuratan, monitoring naskah disetujui, dan pencatatan surat masuk eksternal",
      },
      {
        src: "/images/sidora-admin-generate-nomor.png",
        alt: "Penomoran surat otomatis oleh admin",
        caption: "Modul Admin: Penomoran surat resmi otomatis berdasarkan klasifikasi kode arsip daerah Pergub Lampung No. 14 & 16 Tahun 2023",
      },
      {
        src: "/images/sidora-kelola-pengguna.png",
        alt: "Kelola pengguna dan hak akses SIDORA",
        caption: "Modul Admin: Manajemen pengguna dan kontrol akses berbasis peran (RBAC) untuk Admin, Pegawai, dan Pimpinan serta atribusi jabatan dan NIP",
      },
    ],
    featured: true,
  },
  {
    slug: "analisis-churn",
    title: "Analisis Churn Pelanggan Bank",
    summary:
      "Dashboard Looker Studio dan laporan 6 insight dari dataset churn bank di Kaggle, lengkap dengan rekomendasi retensi.",
    role: "Proyek mandiri.",
    problem:
      "Bank ingin tahu pelanggan seperti apa yang paling berisiko berhenti, agar strategi retensi lebih tepat sasaran.",
    did: [
      "Membersihkan data (hapus duplikat, perbaiki salah ketik) dan membuat kolom kelompok saldo, usia, dan skor kredit dengan rumus IFS di Excel",
      "Mengeksplorasi pola churn per negara, usia, keaktifan, gender, saldo, dan jumlah produk",
      "Membangun dashboard di Looker Studio dan menulis laporan dengan rekomendasi bisnis",
    ],
    result: [
      "Dari 10.000 pelanggan, 2.037 churn (20,4%). Churn Germany 32,4%, hampir dua kali France (16,2%) dan Spain (16,7%).",
      "Member tidak aktif churn 26,9% dibanding 14,3% pada member aktif. Segmen paling rawan adalah usia 46 sampai 60 di Germany (67,3%).",
      "Dua produk tampak paling stabil (churn 8%), tetapi data 3 sampai 4 produk terlalu kecil (266 dan 60 pelanggan) untuk disimpulkan.",
    ],
    limits: "Analisis bersifat deskriptif pada data publik, belum ada model prediksi.",
    recommendations: [
      "Prioritaskan Germany untuk investigasi lebih lanjut (survei kepuasan atau wawancara), karena polanya berbeda dari France dan Spain di hampir semua dimensi.",
      "Buat program retensi khusus untuk pelanggan usia 46 sampai 60, terutama di Germany (churn 67,3%).",
      "Jalankan kampanye reaktivasi untuk member tidak aktif, khususnya yang bersaldo tinggi. Keaktifan adalah faktor yang paling membedakan dalam analisis ini dan paling mungkin ditindaklanjuti.",
      "Dorong cross-sell ke produk kedua karena paling stabil, dan hindari menjual produk ketiga tanpa strategi retensi tambahan.",
      "Jadikan perempuan tidak aktif sebagai kelompok prioritas program loyalitas (churn 32% dibanding 11% pada laki-laki aktif).",
    ],
    stack: ["Excel", "Looker Studio", "Kaggle"],
    links: [
      { label: "Buka dashboard", href: "https://datastudio.google.com/reporting/def2c868-9123-4873-9e3b-1a0cf5c56028" },
      { label: "Baca laporan (PDF)", href: "/laporan/ringkasan-churn.pdf" },
    ],
    images: [{ src: "/images/dashboard-churn.png", alt: "Dashboard analisis churn pelanggan bank", caption: "Dashboard Looker Studio" }],
  },
  {
    slug: "documorph-studio",
    title: "DocuMorph-Studio",
    summary:
      "Aplikasi web serbaguna untuk konversi multi-format, manipulasi dokumen, dan intelligent document scanning dengan integrasi model deep learning YOLOv11-seg serta arsitektur zero data retention untuk privasi berkas.",
    role: "Pengembang mandiri (full stack & deep learning researcher). Kode tersedia di GitHub.",
    problem:
      "Kebutuhan alat pengolahan dokumen menyeluruh yang praktis, cepat, dan sepenuhnya aman dari risiko kebocoran privasi (tanpa penyimpanan permanen di server pihak ketiga), sekaligus mampu memindai dokumen miring atau bergelombang secara otomatis menggunakan computer vision berbasis kecerdasan buatan.",
    did: [
      "Mengembangkan backend performa tinggi dengan FastAPI yang mencakup 3 kelompok fitur utama: Convert (PDF ↔ Word, Excel, PowerPoint, Gambar, dan konversi ke Markdown terstruktur untuk AI/LLM), Edit & Organize (Merge dengan thumbnail interaktif, Split custom/ZIP, Compress 4 tingkat), serta Clean & AI Scan",
      "Melatih dan mengintegrasikan model custom YOLOv11 segmentation (YOLOv11-seg) untuk deteksi kontur kuadrilateral dokumen sub-pixel dan dewarping perspektif otomatis",
      "Membangun sistem fallback multi-strategi berbasis OpenCV (Canny Edge + Otsu, Morphological Gradient, HSV Saturation, Adaptive Thresholding) untuk menjamin deteksi sudut dokumen tetap presisi dalam berbagai kondisi pencahayaan",
      "Mengimplementasikan fitur smart watermark removal: pembersihan watermark CamScanner dan header/footer pada level vektor PDF asli tanpa merusak font/mengaburkan halaman, serta OpenCV inpainting untuk watermark gambar",
      "Menerapkan arsitektur Zero Data Retention: file masukan dan hasil diproses secara ephemeral dan langsung dihancurkan seketika setelah diunduh (via FastAPI BackgroundTask) serta dibersihkan rutin oleh worker otomatis",
      "Merancang antarmuka web modern yang responsif (Plus Jakarta Sans) dengan drag-and-drop urutan halaman PDF dan kanvas penyesuaian poligon sudut dokumen yang ramah layar sentuh",
      "Memperkuat keamanan backend (security.py): validasi magic bytes file signature, sanitasi nama file dan header HTTP (anti path-traversal & CRLF injection), pembatasan ukuran upload/batch (maks. 50 MB/file, 50 file atau 150 MB/batch), serta hardening rate limiting pada proxy header",
      "Mengoptimasi konsumsi memori YOLOv11 agar berjalan di lingkungan 512 MB RAM (seperti Render) dan memakai PyTorch CPU-only pada Docker build untuk mempercepat CI serta memperkecil ukuran image",
      "Membangun 8 modul pengujian otomatis pytest (smoke, merge/split, validasi keamanan, zero retention, isolasi konkurensi, kompresi/watermark, konversi, dan scanner) serta pipeline CI/CD Jenkinsfile (Ruff lint, Bandit SAST, cek sintaks JS, pytest, dan Docker build)",
    ],
    result: [
      "Mendukung konversi dua arah dokumen kantor (Word, Excel, PowerPoint) serta ekspor ke format Markdown ramah AI ingestion/LLM",
      "Engine kompresi 4-tier (Low, Medium, High, Extreme) dengan ekstraksi dan resampling grafis raster internal",
      "Pembersihan watermark vektor secara lossless dan pemindaian dokumen cerdas berkat model YOLOv11-seg",
      "Arsitektur cloud-ready yang teruji otomatis (8 suite pytest, Ruff, Bandit SAST, Jenkins CI) dan telah dioptimasi agar dapat berjalan efisien di lingkungan 512 MB RAM maupun container Docker CPU-only",
    ],
    limits:
      "Meski konsumsi memori YOLOv11-seg sudah dioptimasi untuk lingkungan 512 MB RAM, pemrosesan batch dokumen besar secara bersamaan tetap membutuhkan alokasi memori yang memadai. Fitur konversi berbasis format Microsoft Office tertentu membutuhkan headless engine atau dependensi pendukung lokal (Ghostscript dan Poppler) untuk ekstraksi tabel Camelot.",
    stack: [
      "Python",
      "FastAPI",
      "YOLOv11-seg",
      "OpenCV",
      "PyMuPDF",
      "Camelot",
      "pdf2docx",
      "ReportLab",
      "JavaScript",
      "Docker",
      "Pytest",
      "Jenkins",
    ],
    links: [
      { label: "Kode di GitHub", href: "https://github.com/MuhammadFebriArdiyanSaputra/converter-app" },
      { label: "Riset Model YOLOv11-seg", href: "https://github.com/MuhammadFebriArdiyanSaputra/document-dewarping-yolo11seg" },
    ],
    images: [
      {
        src: "/images/menu-convert-documorph.png",
        alt: "Menu Convert DocuMorph Studio",
        caption: "Menu Convert: Konversi multi-format PDF, Word, Excel, PPT, Markdown AI, dan Gambar",
      },
      {
        src: "/images/menu-edit&orgnize-documorph.png",
        alt: "Menu Edit & Organize DocuMorph Studio",
        caption: "Menu Edit & Organize: Penggabungan (Merge), pemisahan (Split), dan kompresi PDF 4-tier",
      },
      {
        src: "/images/menu-bersihkan&scan-documorph.png",
        alt: "Menu Bersihkan & AI Scan DocuMorph Studio",
        caption: "Menu Bersihkan & Scan: AI document scanner berbasis YOLOv11-seg dan pembersihan watermark",
      },
    ],
  },
  {
    slug: "smartscan-yolo11seg",
    title: "SmartScan: Segmentasi Tepi Dokumen & Dewarping dengan YOLO11-seg",
    summary:
      "Pipeline end-to-end segmentasi poligon dokumen dan pelurusan perspektif otomatis (dewarping) menggunakan YOLO11n-seg pada 5.075 gambar bebas data leakage, dirancang ringan (ONNX ~11,2 MB) untuk aplikasi pemindai web dan mobile.",
    role: "Proyek riset mandiri (rekayasa dataset, pelatihan model, dan algoritma dewarping). Kode dan notebook tersedia di GitHub.",
    problem:
      "Bounding box standar ([x, y, w, h]) gagal menangkap batas dokumen yang difoto miring atau melengkung. Untuk menghasilkan pindaian datar berkualitas scan, sistem harus menyegmentasi poligon batas dokumen secara presisi, mengekstrak tepat 4 titik sudut, dan menerapkan transformasi perspektif (homografi 3×3).",
    did: [
      "Menggabungkan dua sumber dataset berbeda menjadi 5.075 gambar: Docs_Scanner dari Roboflow Universe (4.240 gambar dokumen sintetis & kantor) dan Fairscan Dataset (835 foto smartphone dunia nyata dengan bayangan tangan, oklusi jari, struk, dan latar belakang kompleks)",
      "Menghilangkan data leakage dengan Group-Based Stratified Splitting berdasarkan base_id dokumen sehingga seluruh varian augmentasi tetap berada di split yang sama (0% overlap antara train 4.056, valid 509, dan test 510 gambar)",
      "Melatih model ringan YOLO11n-seg (~2,85 juta parameter, 9,7 GFLOPs) pada GPU Tesla T4 di Kaggle dan mengekspor bobot ke format ONNX (~11,2 MB)",
      "Merancang algoritma ekstraksi 4 sudut adaptif berbasis Convex Hull dan pencarian epsilon iteratif cv2.approxPolyDP (dengan fallback titik ekstremal diagonal) sebelum menerapkan cv2.warpPerspective untuk dewarping",
    ],
    result: [
      "Mencapai Mask mAP@50 sebesar 99,40% dan mAP@50-95 sebesar 97,64% (Precision 99,39%, Recall 99,23%, F1-Score 99,31%) pada data uji bebas leakage.",
      "Kecepatan inferensi ~4,1 ms per frame di GPU dan ~25 ms di CPU mobile dengan ukuran model ONNX ~11,2 MB.",
      "Model telah diintegrasikan sebagai mesin AI Document Scanner pada backend aplikasi DocuMorph-Studio.",
    ],
    limits:
      "Dataset gabungan masih berfokus pada dokumen datar hingga sedikit melengkung; lipatan kertas ekstrem atau dokumen yang terpotong keluar frame masih memerlukan penyesuaian titik sudut manual di antarmuka pengguna.",
    stack: ["Python", "YOLO11-seg", "PyTorch", "OpenCV", "ONNX", "Kaggle"],
    links: [
      { label: "Kode di GitHub", href: "https://github.com/MuhammadFebriArdiyanSaputra/document-dewarping-yolo11seg" },
    ],
    table: {
      caption: "Hasil evaluasi YOLO11n-seg pada dataset gabungan (5.075 gambar)",
      head: ["Metrik", "Mask (Segmentasi)", "Bounding Box", "Keterangan"],
      rows: [
        ["Precision", "99,39%", "99,03%", "False positive minimal pada latar belakang kompleks"],
        ["Recall", "99,23%", "99,01%", "Mendeteksi dokumen di bawah bayangan & oklusi jari"],
        ["F1-Score", "99,31%", "99,02%", "Rata-rata harmonik Precision dan Recall"],
        ["mAP@50", "99,40%", "99,39%", "Mean Average Precision pada ambang IoU 0,50"],
        ["mAP@50-95", "97,64%", "97,64%", "Metrik segmentasi ketat standar COCO lintas skala"],
      ],
      note: "Dilatih pada GPU Tesla T4 di Kaggle (4.056 train / 509 valid / 510 test, 0% overlap base_id). Kompleksitas: 2.849.467 parameter (~2,85M), 9,7 GFLOPs, inferensi ~4,1 ms GPU / ~25 ms CPU mobile, ONNX ~11,2 MB.",
    },
    images: [
      {
        src: "/images/smartscan-yolo11seg-preview.jpg",
        alt: "Visualisasi anotasi poligon dataset gabungan Docs_Scanner dan Fairscan",
        caption: "Sampel dataset gabungan: Docs_Scanner (atas) dan Fairscan dunia nyata (bawah) dengan anotasi poligon dan titik sudut",
        wide: true,
      },
    ],
  },
  {
    slug: "celep",
    title: "CELEP — C++ E-Learning & Interactive Course Platform",
    summary:
      "Aplikasi web Learning Management System (LMS) full stack berbasis Laravel 10 untuk mempelajari pemrograman C++ secara terstruktur dari dasar hingga proyek akhir, dilengkapi kuis interaktif, code runner, sertifikat PDF otomatis, dan integrasi pembayaran Midtrans.",
    role: "Pengembang mandiri (Full Stack). Merancang skema database, autentikasi & RBAC, modul kurikulum, serta integrasi payment gateway Midtrans.",
    problem:
      "Pembelajaran pemrograman C++ sering terfragmentasi antara teori, latihan soal, dan praktik kompilasi lokal. Diperlukan platform LMS terpadu dengan alur kurikulum bertahap, evaluasi otomatis, serta mekanisme upgrade akses kelas PRO yang aman dan terverifikasi.",
    did: [
      "Membangun aplikasi web full stack dengan Laravel 10, PHP 8.2+, Tailwind CSS 3, Alpine.js 3, dan MySQL/MariaDB dengan antarmuka cyber-dark yang responsif",
      "Menyusun kurikulum terstruktur 6 level: Level 1–3 Gratis (Pengenalan, Variabel & I/O, Percabangan) dan Level 4–6 PRO (Perulangan, Fungsi & Modularitas, serta Proyek Akhir POS Kasir CLI C++ dengan struct, vector, dan fstream)",
      "Mengimplementasikan kuis pilihan ganda per level dengan penilaian real-time, pelacakan progres belajar per sub-bab, serta Ujian Akhir komprehensif yang menghasilkan sertifikat digital PDF",
      "Mengintegrasikan Midtrans Snap API untuk upgrade akun ke PRO melalui QRIS, e-wallet (GoPay, DANA, ShopeePay), Virtual Account bank, dan kartu kredit, lengkap dengan callback (/payment/success) dan backend webhook untuk pembaruan status isPremium serta riwayat invoice",
      "Menerapkan Role-Based Access Control (RBAC) dan middleware gatekeeper untuk memisahkan hak akses Student (Free/PRO) serta panel Administrator untuk mengelola materi, pengguna, dan transaksi",
      "Menambahkan autentikasi OAuth (Social Login Google & Facebook) serta rute verifikasi keaslian sertifikat digital berbasis nomor seri (/sertifikat/verify/{serial})",
    ],
    result: [
      "Platform LMS berjalan end-to-end dari registrasi pengguna (termasuk OAuth sosial), akses materi & video, kuis per level, hingga ujian akhir serta penerbitan dan verifikasi sertifikat PDF.",
      "Alur pembayaran Midtrans terotomatisasi dari checkout hingga aktivasi akses PRO dan pencatatan riwayat transaksi.",
    ],
    limits:
      "Integrasi pembayaran dikonfigurasi pada mode Midtrans Sandbox untuk pengujian, serta eksekusi code runner online memerlukan lingkungan compiler yang terisolasi pada server produksi.",
    stack: ["Laravel 10", "PHP", "MySQL", "Tailwind CSS", "Alpine.js", "Midtrans"],
    links: [{ label: "Kode di GitHub", href: "https://github.com/MuhammadFebriArdiyanSaputra/CELEP" }],
    images: [
      {
        src: "/images/dashboard-CELEP.png",
        alt: "Dashboard silabus dan materi kursus CELEP",
        caption: "Halaman Ruang Belajar: Silabus 6 level terstruktur (Level 1–3 Gratis dan Level 4–6 PRO dengan proteksi akses)",
      },
      {
        src: "/images/materi-celep.png",
        alt: "Halaman materi pembelajaran C++ di CELEP",
        caption: "Halaman Materi: Tujuan pembelajaran, embed video tutorial, dan penjelasan sintaks C++",
      },
      {
        src: "/images/Code-Editor-CELEP.png",
        alt: "Code editor C++ interaktif pada CELEP",
        caption: "Fitur Coba Sendiri: Editor dan runner kode C++ (g++) interaktif dengan dukungan input dan output konsol",
        wide: true,
      },
    ],
  },
  {
    slug: "buku-tenagakerja",
    title: "Buku Data Ketenagakerjaan Provinsi Lampung",
    summary:
      "Aplikasi web interaktif berbasis React 19, Vite, dan Tailwind CSS v4 untuk menyajikan 12 bab data ketenagakerjaan Provinsi Lampung (2022–2024) lengkap dengan grafik Chart.js, peta choropleth Leaflet, dan ekspor PDF A4 landscape.",
    role: "Pengembang mandiri (Full Stack / Frontend). Memigrasi arsitektur dari Laravel 12 menjadi static site React + Vite yang ringan dan cepat.",
    problem:
      "Buku Data Ketenagakerjaan Provinsi Lampung sebelumnya berbentuk dokumen statis sehingga pembaca sulit menelusuri puluhan tabel antar-bab, membandingkan tren antar-kabupaten/kota secara visual, maupun mencetak tabel lebar secara utuh.",
    did: [
      "Merancang ulang dan memigrasi aplikasi dari Laravel 12 ke arsitektur static site murni berbasis React 19, Vite 5, dan Tailwind CSS v4 dengan navigasi 12 bab dinamis dari JSON",
      "Membangun visualisasi grafik interaktif (bar, line, pie, doughnut, radar) menggunakan Chart.js (react-chartjs-2) serta kartu ringkasan statistik responsif",
      "Mengintegrasikan peta choropleth interaktif per kabupaten/kota Provinsi Lampung menggunakan Leaflet (react-leaflet) dan file GeoJSON",
      "Merancang tata letak cetak @media print khusus A4 landscape agar tabel data yang lebar dan panjang dapat diekspor ke PDF secara utuh multi-halaman",
      "Menambahkan ESLint, pengujian otomatis Vitest + React Testing Library (uji komponen UI dan validasi integritas seluruh dataset JSON), serta pipeline CI GitHub Actions",
    ],
    result: [
      "Seluruh 12 bab data ketenagakerjaan Provinsi Lampung (kompilasi Disnaker 2022–2024) dapat diakses secara interaktif tanpa memerlukan server backend.",
      "Integritas seluruh file JSON data dan komponen UI terverifikasi otomatis oleh Vitest dan GitHub Actions CI pada setiap pembaruan.",
    ],
    limits:
      "Menggunakan dataset JSON statis kompilasi Buku Tenaga Kerja Provinsi Lampung 2025 (periode 2022–2024) tanpa koneksi API atau pembaruan basis data real-time.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Chart.js",
      "Leaflet",
      "Vitest",
      "GitHub Actions",
    ],
    links: [
      { label: "Kode di GitHub", href: "https://github.com/MuhammadFebriArdiyanSaputra/buku-tenagakerja" },
      { label: "Buka demo", href: "https://buku-tenagakerja.vercel.app/" },
    ],
    images: [
      {
        src: "/images/penduduk-yang-bekerja.png",
        alt: "Visualisasi data penduduk yang bekerja di Buku Data Ketenagakerjaan Provinsi Lampung",
        caption: "Halaman Penduduk Bekerja: Grafik interaktif Chart.js, ringkasan statistik, dan tabel data ketenagakerjaan",
      },
      {
        src: "/images/kata-pengantar.png",
        alt: "Halaman Kata Pengantar Buku Data Ketenagakerjaan Provinsi Lampung",
        caption: "Halaman Pengantar & Navigasi 12 Bab: Tata letak responsif dengan sidebar navigasi dinamis",
      },
    ],
  },
];

const meta: Record<string, Pick<Project, "category" | "icon" | "short" | "stat" | "cover">> = {
  "analisis-ketenagakerjaan-lampung": {
    category: "Data analyst",
    icon: "chart",
    short: "Dashboard dan laporan 28 pertanyaan dari data ketenagakerjaan Lampung 2022 sampai 2024, dipresentasikan ke Bidang Perencanaan Disnaker.",
    stat: { value: "4,52% → 4,19%", label: "TPT turun, tetapi jumlah penganggur justru naik tipis" },
    cover: [{ src: "/images/dashboard-Ketenagakerjaan.png", alt: "Dashboard ketenagakerjaan Lampung" }],
  },
  sidora: {
    category: "Full stack",
    icon: "file",
    short: "Sistem tata naskah dinas elektronik (e-office) berbasis regulasi Pergub Lampung dengan persetujuan berjenjang.",
    stat: { value: "3 role", label: "pegawai, pimpinan, dan admin dengan verifikasi berjenjang" },
    cover: [
      { src: "/images/sidora-dashboard-pegawai.png", alt: "Dashboard pegawai SIDORA" },
      { src: "/images/sidora-dashboard-pimpinan.png", alt: "Dashboard pimpinan SIDORA" },
    ],
  },
  "deteksi-kerusakan-jalan-efficientdet": {
    category: "Machine learning",
    icon: "scan",
    short: "Membandingkan EfficientDet D0, D2, dan D3 untuk mendeteksi kerusakan jalan pada RDD2022.",
    stat: { value: "0,566", label: "mAP@0,50 terbaik (D2)" },
    cover: [
      { src: "/images/rdd2022-distribusi.webp", alt: "Distribusi data RDD2022" },
      { src: "/images/effdet-d2-prediksi.webp", alt: "Prediksi EfficientDet D2" },
    ],
  },
  "analisis-churn": {
    category: "Data analyst",
    icon: "trend",
    short: "Dashboard dan 6 insight untuk memahami pelanggan bank yang berisiko berhenti.",
    stat: { value: "20,4%", label: "churn dari 10.000 pelanggan" },
    cover: [{ src: "/images/dashboard-churn.png", alt: "Dashboard analisis churn" }],
  },
  "documorph-studio": {
    category: "Full stack",
    icon: "cog",
    short: "Aplikasi web konversi, manipulasi dokumen, dan AI document scanner (YOLOv11-seg) berarsitektur zero data retention.",
    stat: { value: "Zero Data", label: "retention & AI scan (YOLOv11)" },
    cover: [
      { src: "/images/menu-convert-documorph.png", alt: "Tampilan Menu Convert DocuMorph Studio" },
      { src: "/images/menu-bersihkan&scan-documorph.png", alt: "Tampilan AI Document Scanner DocuMorph Studio" },
    ],
  },
  "smartscan-yolo11seg": {
    category: "Machine learning",
    icon: "scan",
    short: "Segmentasi tepi dokumen presisi dan dewarping perspektif otomatis dengan YOLO11n-seg bebas data leakage.",
    stat: { value: "97,64%", label: "mAP@50-95 mask segmentasi (2,85M parameter)" },
    cover: [
      { src: "/images/smartscan-yolo11seg-preview.jpg", alt: "Sampel dataset gabungan Docs_Scanner dan Fairscan" },
    ],
  },
  celep: {
    category: "Full stack",
    icon: "cog",
    short: "Platform e-learning C++ berbasis Laravel 10 dengan kurikulum 6 level, code editor interaktif, dan pembayaran Midtrans.",
    stat: { value: "6 Level", label: "kurikulum C++ (Free & PRO via Midtrans)" },
    cover: [
      { src: "/images/dashboard-CELEP.png", alt: "Dashboard silabus dan materi kursus CELEP" },
      { src: "/images/Code-Editor-CELEP.png", alt: "Code editor C++ interaktif pada CELEP" },
    ],
  },
  "buku-tenagakerja": {
    category: "Full stack",
    icon: "chart",
    short: "Aplikasi web interaktif React + Vite untuk 12 bab data ketenagakerjaan Lampung (2022–2024) dengan Chart.js dan peta Leaflet.",
    stat: { value: "12 Bab", label: "data ketenagakerjaan interaktif & peta GeoJSON" },
    cover: [
      { src: "/images/penduduk-yang-bekerja.png", alt: "Visualisasi data penduduk bekerja Buku Tenaga Kerja Lampung" },
      { src: "/images/kata-pengantar.png", alt: "Halaman pengantar Buku Tenaga Kerja Lampung" },
    ],
  },
};

const order = [
  "analisis-ketenagakerjaan-lampung",
  "sidora",
  "deteksi-kerusakan-jalan-efficientdet",
  "analisis-churn",
  "documorph-studio",
  "smartscan-yolo11seg",
  "celep",
  "buku-tenagakerja",
];

export const projects: Project[] = order.map((slug) => {
  const r = raw.find((x) => x.slug === slug)!;
  return { ...r, ...meta[slug] } as Project;
});

export const skills = [
  { group: "Data", items: ["Excel (pivot, rumus IFS, XLOOKUP, INDEX, FILTER)", "Looker Studio", "Pembersihan data", "SQL (dasar)"] },
  { group: "Machine learning", items: ["Python", "Pandas", "NumPy", "EfficientDet", "YOLOv8 / YOLOv11", "OpenCV"] },
  { group: "Web", items: ["Laravel", "FastAPI", "Next.js", "React", "Vite"] },
  { group: "Bahasa pemrograman", items: ["Python", "PHP", "TypeScript", "JavaScript"] },
  { group: "Database", items: ["MySQL", "PostgreSQL"] },
  { group: "Lainnya", items: ["Git", "Docker", "Pytest", "Vitest", "GitHub Actions"] },
];