export const website = "https://www.andikafirmansyah.web.id";
export const catalog = [
  { slug: "studora", ready: true, revised: "2027-01-02" },
  { slug: "qraft", ready: true, revised: "2027-01-02" },
  { slug: "kostflow", ready: true, revised: "2027-01-02" },
];
export function dateLabel(iso, lang) {
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
export function notePath(key) {
  if (key === "catatan") return "/catatan/";
  const item = /^n\d+$/.test(key) && catalog[Number(key.slice(1))];
  return item?.ready ? "/catatan/" + item.slug + "/" : "/#" + key;
}
export function noteRoute(path) {
  const clean = path.replace(/index\.html$/, "").replace(/\/?$/, "/");
  if (clean === "/catatan/") return "catatan";
  const i = catalog.findIndex((item) => item.ready && clean === "/catatan/" + item.slug + "/");
  return i < 0 ? null : "n" + i;
}
export function metaFor(key, lang) {
  if (key === "catatan")
    return {
      title: (lang === "en" ? "All notes" : "Semua catatan") + " · Andika Firmansyah",
      description:
        lang === "en"
          ? "Design and development notes from Studora, Qraft and KostFlow."
          : "Catatan desain dan pengembangan Studora, Qraft, dan KostFlow oleh Andika Firmansyah.",
    };
  if (!/^n\d+$/.test(key)) return null;
  const i = Number(key.slice(1));
  if (!catalog[i]?.ready) return null;
  const [, title, description] = textForNotes(lang)[i];
  return { title: title + " · Andika Firmansyah", description, article: true };
}

export function textForNotes(language) {
  const L = (id, en) => (language === "en" ? en : id);
  return [
    [
      "UI/UX",
      L(
        "Mengapa jadwal belajar perlu ditinjau sebelum disimpan?",
        "Why review a study schedule before saving?",
      ),
      L(
        "Tugas Jason perlu 80 menit. Mengapa tambahan 20 menit belum cukup kalau ia sudah punya waktu satu jam?",
        "Jason has an hour for an 80-minute task. Asking for 20 more minutes may still leave work unscheduled.",
      ),
      "draft",
      L(
        [
          [
            "Selisih di atas kertas",
            "Sebelum ada jadwal, saya cukup membandingkan dua angka. Tugas Jason memerlukan 80 menit dan waktu luangnya 60 menit. Selisih 20 menit adalah peringatan pertama. Angka ini belum memperhitungkan cara Jason belajar.",
          ],
          [
            "Lima menit yang tersisa",
            "Studora menyusun dua sesi 25 menit dengan jeda 5 menit di antaranya. Dari satu jam, tersisa 5 menit yang terlalu singkat untuk sesi berikutnya. Jason baru menjadwalkan 50 menit kerja, jadi ia masih perlu mencari 30 menit untuk menuntaskan tugasnya.",
          ],
          [
            "Biarkan Jason memutuskan",
            "Saya menampilkan draf sebelum menyimpan agar Jason bisa memeriksa letak jeda, menambah waktu, atau mengubah rencana. Ukuran keberhasilannya sederhana. Bisakah pengguna menjelaskan dua angka itu, lalu memilih langkah berikutnya?",
          ],
        ],
        [
          [
            "The initial gap",
            "Jason has an hour for 80 minutes of work. The first estimate shows a 20-minute gap before we account for breaks.",
          ],
          [
            "Five spare minutes",
            "Two 25-minute blocks and a five-minute break take 55 minutes. The remaining five minutes cannot fit another block. That leaves 30 minutes of actual work.",
          ],
          [
            "Leave the decision to Jason",
            "The preview lets Jason check the breaks, add time or adjust the plan before saving. I want him to understand both numbers well enough to choose his next step.",
          ],
        ],
      ),
    ],
    [
      "Front-end",
      L("QR terbaca, tapi apakah tujuannya benar?", "A QR code scans, but is the destination right?"),
      L(
        "Satu poster memuat tiga kode QR. Bagaimana cara memilih kode pendaftaran tanpa membuka ketiga tautan?",
        "A poster has three QR codes. How do you find the registration link without opening the other two?",
      ),
      "scan",
      L(
        [
          [
            "Mulai dari posisi",
            "Bayangkan sebuah poster acara. QR di kiri membuka formulir pendaftaran, sedangkan QR di kanan mengarah ke lokasi. Satu daftar tautan tanpa posisi membuat pengguna harus menebak pasangan yang tepat.",
          ],
          [
            "Tunjukkan hasilnya dulu",
            "Di Qraft saya memasangkan nomor area pada gambar dan hasil pemindaian. Pengguna dapat memilih satu area, membaca teks tujuan dan memeriksanya sebelum membuka atau menyalin alamat. Dua kode dengan isi sama tetap memiliki posisi masing-masing.",
          ],
          [
            "Uji hasil ekspor",
            "Setelah membuat ulang kode, pindai salinannya dan bandingkan isi lengkap, termasuk parameter URL. Uji ukuran cetak yang akan dipakai. Bila foto terlalu buram untuk dibaca, coba potong area, ganti foto, atau masukkan kembali alamat yang sudah diketahui.",
          ],
        ],
        [
          [
            "Start with position",
            "A poster might link to registration on the left and a map on the right. A plain list of URLs forces people to guess which is which.",
          ],
          [
            "Show the result first",
            "Numbered regions link the photo with its results. Check the destination before opening or copying a link. Even identical destinations keep their own region.",
          ],
          [
            "Check the export",
            "Scan the new code and compare the entire URL, including parameters. Test the printed size. If a photo is unreadable, crop, retake it or enter a known URL.",
          ],
        ],
      ),
    ],
    [
      "Product design",
      L("Menghitung uang harian setelah menyisihkan sewa", "A daily budget after setting rent aside"),
      L(
        "Dari saldo Rp1.500.000, berapa yang bisa dibelanjakan hari ini jika sewa bulan depan belum dibayar?",
        "How much of a Rp1,500,000 balance can you spend today if next month’s rent is still due?",
      ),
      "math",
      L(
        [
          [
            "Mulai dari hari ini",
            "Pertanyaan pertama saat membeli makan siang sering kali sesederhana “Masih cukup sampai akhir bulan?” Di KostFlow, saya menempatkan jatah hari ini di atas rincian transaksi agar pengguna bisa langsung memperkirakan batas belanjanya.",
          ],
          [
            "Pisahkan dana sewa",
            "Ambil contoh saldo Rp1.500.000. Jika Rp600.000 harus tetap tersedia untuk sewa, hanya Rp900.000 yang bisa dibagi untuk 30 hari. Hasilnya Rp30.000 per hari.",
          ],
          [
            "Jelaskan cara menghitung",
            "Pengguna dapat menelusuri asal angkanya. Jumlah dibulatkan ke bawah agar jatah harian tidak melampaui dana yang tersedia. Ketika sisa hari berubah, hitung kembali. Angka di sini adalah contoh simulasi.",
          ],
        ],
        [
          [
            "Start with today",
            "Will the balance last? Putting a daily budget above transactions brings the answer to the first screen.",
          ],
          [
            "Reserve rent",
            "Take a sample Rp1,500,000 balance. With Rp600,000 reserved for rent, Rp900,000 remains for 30 days, or Rp30,000 a day.",
          ],
          [
            "Show the calculation",
            "Round down to avoid exceeding the available budget. When the remaining days change, recalculate. This is a sample simulation.",
          ],
        ],
      ),
    ],
  ];
}
