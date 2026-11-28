import { useNavigate } from "react-router-dom";
import Carousel3D from "../../components/Carousel3D";
import "../style.css";

export default function Videos() {
  const navigate = useNavigate();

  const botones = [
    { image: "/assets/J1_DRETS_26_27.jpg",  text: "Jornada 1\nFCB-BM GRANOLLERS B",  url: "https://next.nubeespesan.duckdns.org/s/xCMJDC7jTKgwE6m" },
    { image: "/assets/J2_DRETS_26_27.jpg",  text: "Jornada 2\nH. SANT CUGAT A-FCB",  url: "https://next.nubeespesan.duckdns.org/s/eSFWjRn9P9WRqfo" },
    { image: "/assets/J3_DRETS_26_27.jpg",  text: "Jornada 3\nFCB-BM GRANOLLERS A",  url: "https://next.nubeespesan.duckdns.org/s/Sa4PRfLKCWrmoiQ" },
    { image: "/assets/J4_DRETS_26_27.jpg",  text: "Jornada 4\nCH RIBES-FCB",  url: "https://next.nubeespesan.duckdns.org/s/QTbRGe2pEg5B8ek" },
    { image: "/assets/J5_DRETS_26_27.jpg",  text: "Jornada 5\nFCB_B-FCB_A",  url: "https://next.nubeespesan.duckdns.org/s/YNqpeoj9Pt9iyRc" },
    { image: "/assets/J6_DRETS_26_27.jpg",  text: "Jornada 6\nBM GRANOLLERS B-FCB",  url: "http://next.nubeespesan.duckdns.org/s/39p2PBJzx88AmjW" },
    { image: "/assets/J7_DRETS_26_27.jpg",  text: "Jornada 7\nFCB-H. SANT CUGAT",  url: "http://next.nubeespesan.duckdns.org/s/9gg4R4WF8iPQxJq" },
    { image: "/assets/J8_DRETS_26_27.jpg",  text: "Jornada 8\nBM GRANOLLERS A-FCB",  url: "http://next.nubeespesan.duckdns.org/s/k5zj667ELppnR52" },
    { image: "/assets/J9_DRETS_26_27.jpg",  text: "Jornada 9\nFCB-H. RIBES",  url: "https://next.nubeespesan.duckdns.org/s/crCg3jSK7wAqfzZ" },
    { image: "/assets/J10_DRETS_26_27.jpg",  text: "Jornada 10\nFCB A-FCB B",  url: "https://next.nubeespesan.duckdns.org/s/xj2GSezBongXHaE" }, 

  ];

  return (
    <div className="pro-background">
      <div className="stripe-overlay" aria-hidden="true" />

      <div className="page-header">
        <h1>Drets Esportius</h1>
        <p className="page-subtitle">Infantil A · FC Barcelona Handbol</p>
      </div>

      <Carousel3D items={botones} />

      <button className="back-button" onClick={() => navigate("/")}>
        <span className="arrow">←</span>
        Enrere
      </button>
    </div>
  );
}
