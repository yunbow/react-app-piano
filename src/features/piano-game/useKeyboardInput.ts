import { useEffect, useCallback } from 'react';
import { NoteType } from './types';
import { PIANO_KEYS } from '../../Config';

export const useKeyboardInput = (onKeyPress: (note: NoteType) => void) => {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.repeat) return;

    const key = PIANO_KEYS.find(k => k.keyCode === e.keyCode);
    if (key) {
      onKeyPress(key.note);
    }
  }, [onKeyPress]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};