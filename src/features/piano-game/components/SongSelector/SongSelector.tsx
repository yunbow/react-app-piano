import React from 'react';
import { SongName, Song } from '../../types';
import { Label } from '../../../../components/Label';
import { Select } from '../../../../components/Select';
import styles from './SongSelector.module.css';

interface SongSelectorProps {
  songs: Song[];
  selectedSong: SongName;
  onSongChange: (song: SongName) => void;
  className?: string;
}

export const SongSelector: React.FC<SongSelectorProps> = ({
  songs,
  selectedSong,
  onSongChange,
  className = '',
}) => {
  const options = songs.map(song => ({
    value: song.name,
    label: song.title,
  }));

  return (
    <div className={`${styles.songSelector} ${className}`}>
      <Label htmlFor="song-select">曲を選択:</Label>
      <Select
        value={selectedSong}
        onChange={(value) => onSongChange(value as SongName)}
        options={options}
      />
    </div>
  );
};