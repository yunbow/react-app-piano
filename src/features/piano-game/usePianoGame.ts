import { useState, useCallback, useRef } from 'react';
import { NoteType, SongName, PlaybackState, Note } from './types';
import { AUDIO_BASE_URL, AUDIO_FILE_MAPPING } from '../../Config';

export const usePianoGame = () => {
  const [playbackState, setPlaybackState] = useState<PlaybackState>({
    isPlaying: false,
    currentSong: null,
    currentNoteIndex: 0,
    currentNote: null,
  });

  const playbackTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const audioElementsRef = useRef<Record<NoteType, HTMLAudioElement>>({} as Record<NoteType, HTMLAudioElement>);

  const initializeAudioElements = useCallback(() => {
    Object.entries(AUDIO_FILE_MAPPING).forEach(([note, filename]) => {
      if (!audioElementsRef.current[note as NoteType]) {
        const audio = new Audio(`${AUDIO_BASE_URL}${filename}`);
        audio.preload = 'auto';
        audioElementsRef.current[note as NoteType] = audio;
      }
    });
  }, []);

  const playSound = useCallback((note: NoteType) => {
    if (!audioElementsRef.current[note]) {
      initializeAudioElements();
    }

    const audio = audioElementsRef.current[note];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(console.error);
    }
  }, [initializeAudioElements]);

  const playSong = useCallback((notes: Note[], index = 0) => {
    if (!isPlayingRef.current || index >= notes.length) {
      isPlayingRef.current = false;
      setPlaybackState(prev => ({ ...prev, isPlaying: false, currentNoteIndex: 0, currentNote: null }));
      return;
    }

    const { note, duration } = notes[index];
    playSound(note);

    setPlaybackState(prev => ({ ...prev, currentNoteIndex: index, currentNote: note }));

    playbackTimeoutRef.current = setTimeout(() => {
      setPlaybackState(prev => ({ ...prev, currentNote: null }));
      setTimeout(() => {
        playSong(notes, index + 1);
      }, 50);
    }, duration - 50);
  }, [playSound]);

  const startPlayback = useCallback((songName: SongName, notes: Note[]) => {
    if (isPlayingRef.current) return;

    isPlayingRef.current = true;
    setPlaybackState({
      isPlaying: true,
      currentSong: songName,
      currentNoteIndex: 0,
      currentNote: null,
    });

    playSong(notes, 0);
  }, [playSong]);

  const stopPlayback = useCallback(() => {
    isPlayingRef.current = false;
    setPlaybackState({
      isPlaying: false,
      currentSong: null,
      currentNoteIndex: 0,
      currentNote: null,
    });

    if (playbackTimeoutRef.current) {
      clearTimeout(playbackTimeoutRef.current);
      playbackTimeoutRef.current = null;
    }
  }, []);

  return {
    playbackState,
    playSound,
    startPlayback,
    stopPlayback,
    initializeAudioElements,
  };
};