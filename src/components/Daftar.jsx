import { useState} from "react";
import logo from "../assets/logo.svg";
import ilustrasi from "../assets/Ilustrasi.svg";
import "./Login.css";
import { authClient } from "../auth";

function Daftar({ onDaftar, onKeMasuk}) {
    const [nama, setNama] = useState ("");
    const [email, setEmail] = useState ("");
    const [password, setPassword] = useState("");
    const [lihatPassword, setLihatPassword] = useState(false)
    const [error, setError] = useState ("")
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        
        if (nama.trim() === "") {
            setError("Nama wajib diisi.");
            return;
        }
        if (!email.includes("@")) {
            setError("Masukkan alamat email yang valid.");
            return;
        }
        if (password.length < 8) {
            setError("Kata sandi minimal 8 karakter.");
            return;
        }
        
        setError("");
        setLoading(true);
        try {
            const hasil = await authClient.signUp.email({
                name: nama.trim(),
                email,
                password,
            });
            if (hasil.error) {
                setError("Gagal mendaftar: " + hasil.error.message);
                return;
            }
            const sudahMasuk = await onDaftar();
            if (!sudahMasuk) {
                setError("Akun berhasil dibuat. Cek email untuk verifikasi, lalu masuk.");}
            } catch (err) {
                setError("Gagal mendaftar: " + err.message);
            } finally {
                setLoding(false);
            }
        }

    return (
        <div className= "login">
            <section className= "login-kiri">
                <header>
                    <img src={logo} alt="QUIVO" className="login-logo" />
                </header>

                <form className= "login-form" onSubmit={handleSubmit}>
                    <h1> Buat akun QUIVO</h1>
                    <p className = "login-sub">
                        Sudah Punya akun? {" "}
                        <a
                            href="#"
                            className="login-link"
                            onClick={(e)=> {
                                e.preventDefault();
                                onKeMasuk();
                            }}
                        >
                            Masuk
                        </a>
                    </p>

                    <label htmlFor="nama"> Nama lengkap</label>
                    <input
                        id="nama"
                        type="text"
                        placeholder="Nama Kamu"
                        value={nama}
                        onChange={(e)=> setNama(e.target.value)}
                    />

                    <label htmlFor="email"> Alamat Email </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="nama@email.com"
                        value={email}
                        onChange={(e) => setEmail (e.target.value)}
                    />

                    <label htmlFor="password" >Kata sandi</label>
                    <div className="input-password">
                        <input  
                            id="password"
                            type={lihatPassword ? "text" : "password"}
                            placeholder= "Buat kata sandi"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            className="tombol-mata"
                            onClick={() => setLihatPassword (!lihatPassword)}
                            aria-label="Lihat kata sandi"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke= "currentColor" strokeWidth="1.8">
                                <path d= "M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z "/>
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        </button>
                    </div>
                    <p className="login-hint">Gunakan minimal 8 Karakter</p>

                    {error && <p className="login-error">{error}</p>}

                    <button type="submit" className="tombol-masuk" disabled={loading}>
                        {loading ? "Memproses..." : "Daftar gratis"}
                        </button>
                </form>

                <footer className="login-footer">© 2026 QUIVO</footer>
            </section>

            <section className="login-kanan">
                <span className="login-tagline">BELAJAR JADI KEBIASAAN.</span>
                <img src={ilustrasi} alt="ilustrasi orang belajar" className="login-ilustrasi" />
                <div className="login-quote">
                    <h2>
                        Belajar lebih terarah.
                        <br />
                        satu pertanyaan setiap waktu.
                    </h2>
                    <p> Temukan ritmemu bersama QUIVO.</p>
                </div>
            </section>
        </div>
    );
}

export default Daftar;