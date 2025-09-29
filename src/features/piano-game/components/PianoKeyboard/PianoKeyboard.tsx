import React from 'react';
import { PianoKeyboardProps } from '../../types';
import { PianoKey } from '../PianoKey';
import { PIANO_KEYS } from '../../../../Config';
import styles from './PianoKeyboard.module.css';

export const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  onKeyPress,
  activeNote = null,
  className = '',
}) => {
  const whiteKeys = PIANO_KEYS.filter(key => key.type === 'white');
  const blackKeys = PIANO_KEYS.filter(key => key.type === 'black');

  return (
    <div className={`${styles.piano} ${className}`}>
      <div className={styles.pianoKeys}>
        {whiteKeys.map((key) => (
          <PianoKey
            key={key.note}
            note={key.note}
            keyLabel={key.keyLabel}
            type={key.type}
            onPress={onKeyPress}
            isActive={activeNote === key.note}
          />
        ))}
        {blackKeys.map((key) => (
          <PianoKey
            key={key.note}
            note={key.note}
            keyLabel={key.keyLabel}
            type={key.type}
            onPress={onKeyPress}
            isActive={activeNote === key.note}
          />
        ))}
      </div>
    </div>
  );
};