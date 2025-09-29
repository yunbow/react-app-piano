import React, { useState, useEffect } from 'react';
import { SongName } from '../types';
import { PianoGameProps } from '../types';
import { ControlPanel } from '../components/ControlPanel';
import { PianoKeyboard } from '../components/PianoKeyboard';
import { Instructions } from '../components/Instructions';
import { usePianoGame } from '../usePianoGame';
import { useKeyboardInput } from '../useKeyboardInput';
import { SONGS } from '../../../Config';
import styles from './PianoGame.module.css';

export const PianoGame: React.FC<PianoGameProps> = ({
  className = '',
}) => {
  const [selectedSong, setSelectedSong] = useState<SongName>('twinkle');
  const { playbackState, playSound, startPlayback, stopPlayback, initializeAudioElements } = usePianoGame();

  useKeyboardInput(playSound);

  useEffect(() => {
    initializeAudioElements();
  }, [initializeAudioElements]);

  const handlePlay = () => {
    const song = SONGS.find(s => s.name === selectedSong);
    if (song) {
      startPlayback(selectedSong, song.notes);
    }
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <h1 className={styles.title}>ピアノゲーム</h1>

      <ControlPanel
        songs={SONGS}
        selectedSong={selectedSong}
        isPlaying={playbackState.isPlaying}
        onSongChange={setSelectedSong}
        onPlay={handlePlay}
        onStop={stopPlayback}
      />

      <PianoKeyboard onKeyPress={playSound} activeNote={playbackState.currentNote} />

      <Instructions />
    </div>
  );
};