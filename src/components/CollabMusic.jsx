import { useSounds } from "../contexts/MusicContext";

export const CollabMusic = () => {
  const { colMusic, hPlayMusic, curTrackIndex } = useSounds();

  return (
    <div className="all-songs">
      <h2>All Songs ({colMusic.length})</h2>
      <div className="songs-grid">
        {colMusic.map((mus, i) => (
          <div 
          key={i} 
          className= {`song-card ${curTrackIndex === i ? "active" : ""}`}
          onClick={() => hPlayMusic(mus, i)}>
            <div className="song-info">
              <h3 className="song-title">{mus.title}</h3>
              <p className="song-artist">{mus.artiste}</p>
              <span className="song-duration">{mus.dur}</span>
            </div>
            <div className="play-button">
                {curTrackIndex === i ? "⏸" : "▶"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
