import { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.svg";
import Hasil from "./Hasil";
import "./Quiz.css";

const JUMLAH_SOAL = 10;
const DURASI_DETIK = 10 * 60;
const HURUF = ["A", "B", "C", "D"];
const URL_SOAL = `https://opentdb.com/api.php?amount=${JUMLAH_SOAL}&type=multiple`;

function decode(teks){
    const el = document.createElement ("textarea");
    el.innerHTML = teks;
    return el.value;
}

function formatWaktu (detik){
    const menit = Math.floor(detik/60);
    const sisa = detik % 60;
    return `${String(menit).padStart(2, "0")}:${String(sisa).padStart(2, "0")}`;
}

function Quiz ({ user, onLogout}) {
    const KUNCI = `quivo_progres_${user.id}`;

    const [soal, setSoal] = useState ([]);
    const [jawaban, setJawaban] = useState([]);
    const [sisaDetik, setSisaDetik] = useState(DURASI_DETIK);
    const [status, setStatus] = useState ("memuat");
    const sudahMulai = useRef (false);
    const [menuTerbuka, setMenuTerbuka] = useState (false);
    const menuRef = useRef (null);
    const index = jawaban.length;

    async function ambilSoal(){
        setStatus ("memuat");
        try {
            const res = await fetch (URL_SOAL);
            const data = await res.json();
            if(data.response_code !==0){
                setStatus ("gagal");
                return;
            }

            const soalRapi = data.results.map((s) => {
                const benar = decode (s.correct_answer);
                const salah = s.incorrect_answers.map (decode);
                return{
                    kategori : decode (s.category),
                    tingkat : s.difficulty,
                    pertanyaan : decode (s.question),
                    jawabanBenar : benar,
                    pilihan: [...salah, benar].sort (() => Math.random () - 0.5),
                };
            });

            setSoal (soalRapi);
            setJawaban ([]);
            setSisaDetik (DURASI_DETIK);
            setStatus ("siap");
        } catch {
            setStatus ("gagal");
        }
    }

    useEffect (() => {
        if (sudahMulai.current) return ;
        sudahMulai.current = true ;

         const tersimpan = localStorage.getItem(KUNCI);
         if(tersimpan){
            const progres = JSON.parse (tersimpan);
            setSoal (progres.soal);
            setJawaban(progres.jawaban);
            setSisaDetik(progres.sisaDetik);
            setStatus("siap");
         } else {
            ambilSoal();
         }

    }, []);

    useEffect(() => {
        if (status !== "siap") return;
        const timer = setInterval (() => {
            setSisaDetik((d) => d -1);
        }, 1000);
        return () => clearInterval (timer);
    }, [status]);

      useEffect(() => {
        if (status === "siap" && sisaDetik <= 0) {
            selesaikan();
        }
    }, [sisaDetik, status]);

    useEffect(() => {
        if (status === "siap" && sisaDetik > 0){
            localStorage.setItem(KUNCI, JSON.stringify({soal, jawaban, sisaDetik}));
        }
    }, [soal, jawaban, sisaDetik, status]);

    useEffect(() => {
        function klikDiluar (e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuTerbuka(false);
            }
        }
        document.addEventListener("mousedown", klikDiluar);
        return () => document.removeEventListener("mousedown", klikDiluar);
    }, []);


    function selesaikan () {
        localStorage.removeItem(KUNCI);
        setStatus ("selesai");
    }

    function pilihJawaban (pilihan) {
        const jawabanBaru = [
            ...jawaban,
            { pilihan, benar : pilihan === soal [index].jawabanBenar },
        ];
        setJawaban (jawabanBaru);
        
        if (jawabanBaru.length === soal.length){
            selesaikan ();
        }
    }

    const soalSekarang = soal[index];
    const waktuMenipis = sisaDetik <= 60;
    const inisial = user.name
        .split(" ")
        .map((kata) => kata[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();     

    return (
        <div className= "quiz">
            <header className= "quiz-header">
                <div className= "header-kiri">
                    <img src={logo} alt="QUIVO" className="quiz-logo" />
                    <span className= "header-judul" >/ Sesi kuis </span>
                </div>

                <div className="profil" ref={menuRef}>
                    <button className="profil-tombol" onClick={() => setMenuTerbuka(!menuTerbuka)}>
                        <span className="avatar">{inisial}</span>
                        <span className="profil-nama">{user.name.split(" ")[0]}</span>
                        <svg
                            className={menuTerbuka ? "panah putar" : "panah"}
                            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        >
                            <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>

        {menuTerbuka && (
            <div className="profil-menu">
            <div className="profil-menu-atas">
                <span className="avatar besar">{inisial}</span>
                <div className="profil-info">
                <span className="profil-nama-lengkap">{user.name}</span>
                <span className="profil-email">{user.email}</span>
                </div>
            </div>
            <button className="menu-keluar" onClick={onLogout}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <path d="M16 17l5-5-5-5" />
                <path d="M21 12H9" />
                </svg>
                Keluar
            </button>
            </div>
        )}
        </div>
            </header>

            <main className ="quiz-isi">
                {status === "memuat" && <p className="quiz-info" >Memuat soal...</p> }

                {status === "gagal" &&( 
                    <div className="quiz-info">
                        <p>Soal gagal dimuat. Tunggu beberapa detik, lalu coba lagi. </p>
                        <button className="tombol-utama" onClick={ambilSoal}>Coba lagi</button>
                    </div>
                )}

                {status === "siap" && soalSekarang &&(
                    <div className ="sesi">
                        <section className= "kartu-soal">
                            <div className= "soal-atas">
                                <span className= "quiz-kategori">{soalSekarang.kategori}</span>
                            </div>
                    <p className = "nomor-soal"> SOAL {String(index + 1).padStart(2,"0")} </p>
                    <h1 className= "quiz-pertanyaan"> {soalSekarang.pertanyaan}</h1>

                    <div className="quiz-pilihan">
                        {soalSekarang.pilihan.map((p, i) => (
                            <button key={p} className="tombol-pilihan" onClick={() => pilihJawaban(p)}>
                                <span className="huruf">{HURUF[i]}</span>
                                <span>{p}</span>
                            </button>
                        ))}
                    </div>

                    <p className= "petunjuk">
                        Pilih satu jawaban, kamu langsung lanjut ke soal berikutnya.
                    </p>
                </section>

                <aside className= "panel">
                    <p className= "panel-label"> SISA WAKTU</p>
                    <p className={waktuMenipis ? "panel-timer menipis" : "panel-timer"}>

  {formatWaktu(Math.max(sisaDetik, 0))}
</p>

                    <div className= "panel-baris">
                        <span>Soal</span>
                        <strong> {index + 1} / {soal.length} </strong>
                    </div>
                    <div className= "panel-baris">
                        <span>Dijawab</span>
                        <strong className= "hijau"> {jawaban.length} soal</strong>
                    </div>
                    <div className="progres-bar">
                        <div
                        className = "progres-isi"
                        style={{ width: `${(jawaban.length / soal.length) * 100}%`}}
                        />
                    </div>

                    <p className= "panel-label"> NOMOR SOAL</p>
                    <div className= "nomor-grid">
                        {soal.map((_, i) => (
                            <span
                            key={i}
                            className= {i < index ? "nomor terjawab" : i === index ? "nomor aktif" : "nomor"}
                            >
                            {i + 1}
                            </span>
                        ))}
                    </div>

                        <p className= "panel-catatan" >Progres tersimpan otomatis</p>
                </aside>
            </div>
         )}

                {status === "selesai" && (
                    <Hasil
                        total={soal.length}
                        jawaban={jawaban}
                        waktuHabis={sisaDetik <= 0}
                        onUlangi={ambilSoal}
                    />
                )}
            </main>
        </div>
    );
}

export default Quiz;
