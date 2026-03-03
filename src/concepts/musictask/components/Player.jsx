import React, { useRef, useState, useEffect } from "react";
import songs from "../components/Songs";
// import "../music.css";

const Player = () => {
  const audioRef = useRef(null);

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  const currentSong = songs[index];

  // Play / Pause
  const playPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();

    setIsPlaying(!isPlaying);
  };

  // Next song
  const nextSong = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      setIndex(randomIndex);
    } else {
      setIndex((prev) => (prev + 1) % songs.length);
    }
    setIsPlaying(true);
  };

  // Previous song
  const prevSong = () => {
    setIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  // Update time
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  // Seek
  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setCurrentTime(e.target.value);
  };

  // When song ends
  const handleEnded = () => {
    if (isRepeat) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else {
      nextSong();
    }
  };

  // Load new song
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.load();
    if (isPlaying) audioRef.current.play();
  }, [index]);

  // Time format
  const formatTime = (time) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div className="player">
      <img
        src={currentSong.cover}
        alt={currentSong.title}
        className={isPlaying ? "rotate" : ""}
      />

      <h2>{currentSong.title}</h2>

      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
        onEnded={handleEnded}
      >
        <source src={currentSong.src} type="audio/mpeg" />
      </audio>

      {/* Progress bar */}
      <div className="progress-container">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleSeek}
        />
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={() => setIsShuffle(!isShuffle)}
          className={isShuffle ? "active" : ""}>🔀</button>

        <button onClick={prevSong}>⏮</button>
        <button onClick={playPause}>
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button onClick={nextSong}>⏭</button>

        <button onClick={() => setIsRepeat(!isRepeat)}
          className={isRepeat ? "active" : ""}>🔁</button>
      </div>
      <div className="song-list">
        {songs.map((song, i) => (
          <div
            key={song.id}
            className={`song-item ${
              i === index ? "active-song" : ""
            }`}
            onClick={() => {
              setIndex(i);
              setIsPlaying(true);
            }}
          >
            <img src={song.cover} alt={song.title} />
            <h4>{song.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Player;