import Video from "./components/Video";
import madagascarMp4 from "./assets/madagascarcito.mp4";
import { useState } from "react";
import "./App.css";

function App() {
  const [likes, setLikes] = useState(125000);

  const recomendados = [
    "Madagascar 2 - Mejor escena",
    "Los Pingüinos de Madagascar",
    "Madagascar 3 - Circo Europeo",
    "Alex y Marty momentos divertidos",
    "DreamWorks mejores escenas"
  ];

  return (
    <>
      <header className="navbar">
        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png"
            alt="YouTube"
          />
        </div>

        <div className="search">
          <input type="text" placeholder="Buscar" />
          <button>🔍</button>
        </div>

        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="Perfil"
          />
        </div>
      </header>

      <div className="layout">
        <main className="content">
          <Video
            video={madagascarMp4}
            titulo="Madagascar - Reseña"
          />

          <div className="video-details">
            <h2>Madagascar 2</h2>

            <div className="channel-row">
              <div className="channel">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt=""
                />

                <div>
                  <h4>DreamWorks Animation</h4>
                  <p>11.8 M suscriptores</p>
                </div>
              </div>

              <button className="subscribe">
                Suscribirse
              </button>
            </div>

            <div className="actions">
              <button onClick={() => setLikes(likes + 1)}>
                👍 {likes.toLocaleString()}
              </button>

              <button>👎</button>
              <button>↗ Compartir</button>
              <button>💾 Guardar</button>
            </div>

            <div className="description">
              <p>
                <strong>15.2 M visualizaciones</strong> • hace 8 años
              </p>

              <p>
                Escena de la película Madagascar protagonizada por
                Alex, Marty, Gloria y Melman.
              </p>
            </div>
          </div>
        </main>

        <aside className="recommended">
          {recomendados.map((titulo, index) => (
            <div className="recommend-card" key={index}>
              <img
                src={`https://picsum.photos/300/180?random=${index + 1}`}
                alt=""
              />

              <div>
                <h4>{titulo}</h4>
                <p>DreamWorks Animation</p>
                <p>1.2 M vistas</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}

export default App;