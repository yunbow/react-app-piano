import React, { useState, useEffect } from 'react';
import { NoteType, KeyType } from '../../types';
import styles from './PianoKey.module.css';

interface PianoKeyProps {
  note: NoteType;
  keyLabel: string;
  type: KeyType;
  onPress: (note: NoteType) => void;
  isActive?: boolean;
  className?: string;
}

const BLACK_KEY_POSITIONS: Record<NoteType, string> = {
  'C#': styles.blackKey1,
  'D#': styles.blackKey2,
  'F#': styles.blackKey3,
  'G#': styles.blackKey4,
  'A#': styles.blackKey5,
  'C#2': styles.blackKey6,
  'D#2': styles.blackKey7,
} as Record<NoteType, string>;

export const PianoKey: React.FC<PianoKeyProps> = ({
  note,
  keyLabel,
  type,
  onPress,
  isActive = false,
  className = '',
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    onPress(note);
    setIsPressed(true);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    handleClick();
  };

  useEffect(() => {
    if (isPressed) {
      const timeout = setTimeout(() => setIsPressed(false), 150);
      return () => clearTimeout(timeout);
    }
  }, [isPressed]);

  const keyTypeClass = type === 'white' ? styles.white : styles.black;
  const positionClass = type === 'black' ? BLACK_KEY_POSITIONS[note] || '' : '';
  const activeClass = (isActive || isPressed) ? styles.active : '';

  return (
    <div
      className={`${styles.key} ${keyTypeClass} ${positionClass} ${activeClass} ${className}`}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
    >
      <span>{keyLabel}</span>
    </div>
  );
};