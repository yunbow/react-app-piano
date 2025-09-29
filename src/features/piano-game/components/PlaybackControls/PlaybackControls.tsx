import React from 'react';
import { Button } from '../../../../components/Button';
import styles from './PlaybackControls.module.css';

interface PlaybackControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
  className?: string;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  onPlay,
  onStop,
  className = '',
}) => {
  return (
    <div className={`${styles.playbackControls} ${className}`}>
      <Button onClick={onPlay} disabled={isPlaying}>
        再生
      </Button>
      <Button onClick={onStop} variant="stop">
        停止
      </Button>
    </div>
  );
};