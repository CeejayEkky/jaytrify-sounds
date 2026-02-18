import { CollabMusic } from "./components/CollabMusic";
import { Playlists } from "./components/Playlists";
import { SoundPlay } from "./components/SoundPlay";
import { BrowserRouter, Routes, Route } from "react-router";
import { MusicProvider } from "./contexts/MusicContext";
import { NavBar } from "./components/NavBar";

function App() {

  return (
    <BrowserRouter>
      <MusicProvider>
        <div className="app">
          <NavBar />
          <main className="app-main">
            <div className="player-section">
              <SoundPlay />
            </div>
            <div className="content-section">
              <Routes>
                <Route path="/" element={<CollabMusic />}/>
                <Route path="/playlists" element={<Playlists />}/>
              </Routes>
            </div>
          </main>
        </div>
      </MusicProvider>
    </BrowserRouter>
  );

}

export default App;
