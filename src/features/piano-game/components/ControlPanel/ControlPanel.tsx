import React from 'react';
import { ControlPanelProps } from '../../types';
import { SongSelector } from '../SongSelector';
import { PlaybackControls } from '../PlaybackControls';
import styles from './ControlPanel.module.css';

export const ControlPanel: React.FC<ControlPanelProps> = ({
  songs,
  selectedSong,
  isPlaying,
  onSongChange,
  onPlay,
  onStop,
  className = '',
}) => {
  return (
    <div className={`${styles.controls} ${className}`}>
      <SongSelector
        songs={songs}
        selectedSong={selectedSong}
        onSongChange={onSongChange}
      />
      <PlaybackControls
        isPlaying={isPlaying}
        onPlay={onPlay}
        onStop={onStop}
      />
    </div>
  );
};