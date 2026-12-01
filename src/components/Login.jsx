import {useState} from "react";
import logo from "../assets/logo.svg";
import ilustrasi from "../assets/Ilustrasi.svg";
import "./Login.css";
import { authClient } from "../auth";

function Login({onLogin, onKeDaftar }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [lihatPassword, setLihatPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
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
            const hasil = await authClient.signIn.email({ email, password });
            if (hasil.error) {
                setError("Email atau kata sandi salah.");
                return;
            }
            await onLogin();
        } catch (err) {
            setError("Email atau kata sandi salah.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className ="login">
            <section className="login-kiri">
                <header className = "login-header">
                    <img src={logo} alt="QUIVO" className="login-logo" />
                </header>

               <form className="login-form" onSubmit={handleSubmit}>
               <h1>Masuk ke akunmu</h1>
               <p className="login-sub">
                Belum punya akun? {" "}
                <a 
                    href="#"
                    className="login-link"
                    onClick={(e)=> {
                        e.preventDefault ();
                        onKeDaftar();
                    }}
                    > 
                        Daftar gratis 
                    </a>
               </p>
               
               <label htmlFor= "email">Alamat email</label>
               <input
               id = "email"
               type = "email"
               placeholder = "nama@email.com"
               value = {email}
               onChange = {(e) => setEmail(e.target.value)}
                />

                <label htmlFor= "password" > Kata sandi</label>
                <div className = "input-password">
                    <input 
                    id = "password"
                    type = {lihatPassword ? "text" : "password"}
                    placeholder = "Masukkan kata sandi"
                    value = {password}
                    onChange = {(e) => setPassword (e.target.value)}
                    />
                    <button
                     type = "button"
                     className = "tombol-mata"
                     onClick = {() => setLihatPassword(!lihatPassword)}
                     aria-label = "Lihat kata sandi"
                    >
                        <svg width="20" height="20" viewBox = "0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d= "M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z "/>
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                        </button>
                    </div>
                {error && <p className ="login-error">{error}</p>}

                <button type="submit" className="tombol-masuk" disabled={loading}>
                    {loading ? "Memproses..." : "Masuk"}
                </button>
               </form>

                <footer className="login-footer">© 2026 QUIVO</footer>
            </section>
        
        <section className="login-kanan">
            <span className="login-tagline">BELAJAR JADI KEBIASAAN</span>

            <img src={ilustrasi} alt="Ilustrasi" className="login-ilustrasi" />

            <div className="login-quote">
                <h2>
                    Belajar Lebih Terarah,
                    <br />
                    satu pertanyaan setiap waktu
                </h2>
                <p> Temukan ritmemu bersama QUIVO. </p>
            </div>
        </section>
        </div>
    );
}

export default Login;
