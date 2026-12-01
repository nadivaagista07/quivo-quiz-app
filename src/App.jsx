import { useState, useEffect } from "react";
import Login from "./components/Login";
import Daftar from "./components/Daftar";
import Quiz from "./components/Quiz";
import { authClient } from "./auth";

function App() {
  const [user, setUser] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [halaman, setHalaman] = useState("masuk");

  async function cekSesi() {
    const hasil = await authClient.getSession();
    if (hasil.data?.session && hasil.data?.user) {
      setUser(hasil.data.user);
      return true;
    }
    setUser(null);
    return false;
  }

  useEffect(() => {
  cekSesi()
  .catch(() => setUser(null))
  .finally(() => setMemuat(false));
  }, []);

  async function handleLogout() {
    await authClient.signOut();
    setUser(null);
    setHalaman("masuk");
  }

  if (memuat) {
    return <p style={{ padding: 48 }}>Memuat...</p>;
  }

  if (!user) {
    if (halaman === "daftar") {
      return <Daftar onDaftar={cekSesi} onKeMasuk={() => setHalaman("masuk")} />;
    }
    return <Login onLogin={cekSesi} onKeDaftar={() => setHalaman("daftar")} />;
  }

  return <Quiz user={user} onLogout={handleLogout} />;
}

export default App;