import { useNavigate } from "react-router-dom";
import Carousel3D from "../../components/Carousel3D";
import "../style.css";

export default function Videos() {
  const navigate = useNavigate();

  const botones = [
    { image: "/assets/J1_2afase_26_27.jpg",  text: "Jornada 1\nCH RIBES-FCB",  url: "https://next.nubeespesan.duckdns.org/s/zHP8zDiEpf9sA32" },
    { image: "/assets/J2_2afase_26_27.jpg",  text: "Jornada 2\nFCB-LA ROCA",      url: "https://next.nubeespesan.duckdns.org/s/iGn5t492EyHXcKi" },
    //{ image: "/assets/Jornada_3.jpg",  text: "Jornada 3\nFCB-SANT QUIRZE",    url: "https://next.nubeespesan.duckdns.org/s/8qnMADozoBL4SN6" },
    //{ image: "/assets/Jornada_4.jpg",  text: "Jornada 4\nVIROLAI-FCB",        url: "https://next.nubeespesan.duckdns.org/s/ND5PwTLF2HLMXrH" },
    //{ image: "/assets/Jornada_5.jpg",  text: "Jornada 5\nFCB-CREU ALTA",      url: "https://next.nubeespesan.duckdns.org/s/9bxpRrDeLgomjrm" },
    //{ image: "/assets/Jornada_6.jpg",  text: "Jornada 6\nESPLUGUES-FCB",      url: "https://next.nubeespesan.duckdns.org/s/3WLtH5eq9o3niMS" },
    //{ image: "/assets/Jornada_7.jpg",  text: "Jornada 7\nFCB-SARRIA",         url: "https://next.nubeespesan.duckdns.org/s/dNQNN3WAorcQXNg" },
    //{ image: "/assets/Jornada_8.jpg",  text: "Jornada 8\nPALAUTORDERA-FCB",  url: "https://next.nubeespesan.duckdns.org/s/gPtSsxmDCMe59gR" },
    //{ image: "/assets/Jornada_9.jpg",  text: "Jornada 9\nFCB-ST. CUGAT",     url: "https://next.nubeespesan.duckdns.org/s/XDHDxadFT2WEmKM" },
    //{ image: "/assets/Jornada_10.jpg", text: "Jornada 10\nH. ST. QUIRZE-FCB", url: "https://next.nubeespesan.duckdns.org/s/kMkccg8CNmStNPW" },
    //{ image: "/assets/Jornada_11.jpg", text: "Jornada 11\nFCB-VIROLAI VORAMAR", url: "https://next.nubeespesan.duckdns.org/s/HQC3wqEiEWDyD7L" },
    //{ image: "/assets/Jornada_12.jpg", text: "Jornada 12\nCREU ALTA-FCB", url: "https://next.nubeespesan.duckdns.org/s/xdWsKNgFBaqzPiZ" },
    //{ image: "/assets/Jornada_13.jpg", text: "Jornada 13\nFCB-CH ESPLUGUES", url: "https://next.nubeespesan.duckdns.org/s/T66m7z4xFk7WbBT" },
    //{ image: "/assets/Jornada_14.jpg", text: "Jornada_14\nUES SARRIA-FCB", url: "https://next.nubeespesan.duckdns.org/s/5nxPf5zL6Wjtgns" },
  ];

  return (
    <div className="pro-background">
      <div className="stripe-overlay" aria-hidden="true" />

      <div className="page-header">
        <h1>3a Fase</h1>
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
