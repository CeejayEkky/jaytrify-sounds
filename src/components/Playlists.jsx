import { useState } from "react";
import { useSounds } from "../contexts/MusicContext";

export const Playlists = () => {
  const [playlistName, setPlaylistName] = useState("");
  const [chosenPlaylist, setChosenPlaylist] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const { 
    playlists, 
    createPlaylist, 
    colMusic, 
    addSongToPlaylist, 
    curTrackIndex,
    hPlayMusic,
    delPlaylist
  } = useSounds();

  const filtSongs = colMusic.filter((song) => {
    const matches =
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artiste.toLowerCase().includes(searchQuery.toLowerCase());
    
    const isFixedInPlaylist = chosenPlaylist?.songs.some(
      (pSong) => pSong.id === song.id
    );

    return matches && !isFixedInPlaylist;
  });

  const hCreatePlaylist = () => {
    if (playlistName.trim()) {
      createPlaylist(playlistName.trim());
      setPlaylistName("");
    }
  };

  const hAddSong = (song) => {
    if (chosenPlaylist) {
      addSongToPlaylist(chosenPlaylist.id, song);
      setSearchQuery("");
      setShowDropdown(false);
    }
  };

  const hPlaylistPlay = (song) => {
    const globalIndex = colMusic.findIndex((s) => s.id === song.id);
    hPlayMusic(song, globalIndex);
  };

  const delPlaylistNoted = (py) => {
    if (window.confirm(`Are you sure you want to delete "${py.name}"?`)){
      delPlaylist(py.id);
    }
  }

  return (
    <div className="playlists">
      <h2>Playlists</h2>

      <div className="create-playlist">
        <h3>Create New Playlist</h3>
        <div className="playlist-form">
          <input
            type="text"
            placeholder="Playlist Name..."
            className="playlist-input"
            onChange={(e) => setPlaylistName(e.target.value)}
            value={playlistName}
          />
          <button className="create-btn" onClick={hCreatePlaylist}>
            Create
          </button>
        </div>
      </div>
      <div className="playlists-list">
        {playlists.length === 0 ? (
          <p className="empty-message">No playlists created yet</p>
        ) : (
          playlists.map((py, i) => (
            <div className="playlist-item" key={i}>
              <div className="playlist-header">
                <h3>{py.n}</h3>
                <div className="playlist-actions">
                  <button className="delete-playlist-btn"
                  onClick={() => delPlaylistNoted(py)}>Remove</button>
                </div>
              </div>

              <div className="add-song-section">
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search songs to add..."
                    className="song-search-input"
                    value={
                      chosenPlaylist?.id === 
                      py.id ? searchQuery : ""
                    }
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setChosenPlaylist(py);
                      setShowDropdown(e.target.value.length > 0);
                    }}
                    onFocus={(e) => {
                      setChosenPlaylist(py);
                      setShowDropdown(e.target.value.length > 0);
                    }}
                  />
                  {chosenPlaylist?.id === py.id && showDropdown && (
                    <div className="song-dropdown">
                      {filtSongs.length === 0 ? (
                        <div className="dropdown-item no-results">
                          No songs found
                        </div>
                      ) : (
                        filtSongs.slice(0, 5).map((song, i) => (
                          <div key={i} className="dropdown-item" 
                          onClick={() => hAddSong(song)} >
                            <span className="song-title">{song.title}</span>
                            <span className="song-artist">{song.artiste}</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="playlist-songs">
                {py.songs.length === 0 ? 
                (<p className="empty-playlist">No songs in this playlist</p>) : 
                py.songs.map((song, i) => 
                <div key={i}
                className={`playlist-song ${curTrackIndex === 
                colMusic.findIndex((s) => 
                s.id === song.id) ? "active" : ""
                }`}
                onClick={() => hPlaylistPlay(song)}
                >
                  <div className="song-info">
                    <span className="song-title">{song.title}</span>
                    <span className="song-artist">{song.artiste}</span>
                  </div>
                  <span className="song-duration">{song.dur}</span>
                </div>
              )}

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
