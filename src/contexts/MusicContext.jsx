import { createContext, useContext, useEffect, useState } from "react";

const MusicContext = createContext();

const songs = [
  {
    id: 1,
    title: "Fun",
    artiste: "Rema",
    url: "/songs/Jade LeMac - Constellations.mp3",
    dur: "03:09",
  },
  {
    id: 2,
    title: "Ngishutheni",
    artiste: "Goon Flavour, Master KG & Eemoh",
    url: "/songs/Goon Flavour, Master KG & Eemoh - Ngishutheni.mp3",
    dur: "05:16",
  },
  {
    id: 3,
    title: "Power Rangers Theme",
    artiste: "SABAN",
    url: "/songs/Power Rangers ALL Opening Themes.mp3",
    dur: "33:03",
  },
  {
    id: 4,
    title: "MOVIE",
    artiste: "ONEFOUR & Abra Cadabra",
    url: "/songs/ONEFOUR & Abra Cadabra - MOVIE.mp3",
    dur: "03:19",
  },
  {
    id: 5,
    title: "WWE Hell in a Cell 2014",
    artiste: "AJ Lee vs Paige",
    url: "/songs/WWE Hell in a Cell 2014  aj lee vs paige.mp3",
    dur: "10:12",
  },
  {
    id: 6,
    title: "HalfTime Super Bowl for his songs",
    artiste: "Kendrick Lamar",
    url: "/songs/Kendrick Lamar's Super Bowl Halftime Show 2025.mp3",
    dur: "13:20",
  },
];

export const MusicProvider = ({ children }) => {
  const [colMusic, setColMusic] = useState(songs);
  const [curTrack, setCurTrack] = useState(songs[0]);
  const [curTrackIndex, setCurTrackIndex] = useState(0);
  const [currentTime, setCurTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const savedPlaylists = localStorage.getItem("jayTrifySoundsPlaylists")
    if (savedPlaylists) {
      const playlists = JSON.parse(savedPlaylists);
      setPlaylists(playlists);
    }else {
      localStorage.removeItem("jayTrifySoundsPlaylists")
    }
  }, [])

  useEffect(() => {
    if(playlists.length > 0) {
      localStorage.setItem("jayTrifySoundsPlaylists", JSON.stringify(playlists))
    }
  }, [playlists])


  const hPlayMusic = (mus, i) => {
    setCurTrack(mus);
    setCurTrackIndex(i);
    setIsPlaying(false);
  };

  const nextTrack = () => {
    setCurTrackIndex((prev) => {
      const nextIndex = (prev + 1) % colMusic.length;
      setCurTrack(colMusic[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurTrackIndex((prev) => {
      const prevIndex = prev === 0 ? colMusic.length - 1 : prev - 1;
      setCurTrack(colMusic[prevIndex]);
      return prevIndex;
    });
    setIsPlaying(false);
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (n) => {
    const newPlaylist = {
      id: Date.now(),
      n,
      songs: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const delPlaylist = (pId) => {
    setPlaylists((prev) => 
    prev.filter((py) => py.id !== pId))
  }

  const addSongToPlaylist = (pId, song) => {
    setPlaylists((prev) => prev.map((py) => {
      if (py.id === pId) {
        return {...py, songs: [...py.songs, song]}
      } else {
        return py;
      }
    }))
  }

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return (
    <MusicContext.Provider
      value={{
        colMusic,
        hPlayMusic,
        curTrack,
        curTrackIndex,
        currentTime,
        setCurTime,
        formatTime,
        duration,
        setDuration,
        nextTrack,
        prevTrack,
        play,
        pause,
        isPlaying,
        setIsPlaying,
        volume,
        setVolume,
        createPlaylist,
        playlists,
        addSongToPlaylist,
        setCurTrack,
        delPlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useSounds = () => {
  const contextVal = useContext(MusicContext);
  if (!contextVal) {
    throw new Error("useSounds must be used inside of MusicProvider");
  }
  return contextVal;
};
