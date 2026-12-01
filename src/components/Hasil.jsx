function Hasil ({ total, jawaban, waktuHabis, onUlangi}){
    const dijawab = jawaban.length;
    const benar = jawaban.filter((j) => j.benar).length;
    const salah = dijawab - benar;
    const kosong = total - dijawab ;
    const skor = Math.round((benar / total)*100);

    return (
        <div className="hasil">
            <h1 className="hasil-judul">Hasil pengerjaan kuis kamu</h1>
            <p className="hasil-sub">
                {waktuHabis
                ? "Waktu habis! Kuis ditutup otomatis. Ini ringkasan jawabanmu."
                : "Semua soal sudah kamu jawab. Ini ringkasan jawabanmu."}
            </p>

            <div className="hasil-kartu">
                <p className="hasil-label">RINGKASAN HASIL</p>

                {/*Lingkaran skor: warna hijau sepanjang persentase skor */}
                <div
                    className="hasil-lingkaran"
                    style={{ background: `conic-gradient(#087f5b ${skor}%, #e2e7e3 0)` }}
                >
                    <div className="hasil-lingkaran-dalam">
                        <strong>{skor}%</strong>
                        <span>Skor akhir</span>
                    </div>
                </div>

                <p className="hasil-ringkas">
                    {benar} dari {total} soal benar
                </p>

                <div className="hasil-baris">
                    <span>Jumlah benar</span>
                    <strong className="hijau">{benar}</strong>
                </div>
                <div className="hasil-baris">
                    <span>Jumlah salah</span>
                    <strong className="merah">{salah}</strong>
                </div>
                <div className="hasil-baris">
                    <span>Total soal dijawab</span>
                    <strong>
                        {dijawab} / {total}
                    </strong>
                </div>
                {kosong > 0 && <p className="hasil-kosong">{kosong} soal belum sempat dijawab</p>}

                <button className="tombol-utama lebar" onClick={onUlangi}>
                    Ulangi kuis
                </button>
            </div>
        </div> 
    );
}

export default Hasil;