export type NoteType = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B' | 'C2' | 'C#2' | 'D2' | 'D#2' | 'E2';

export type KeyType = 'white' | 'black';

export type SongName = 'twinkle' | 'ode' | 'sakura' | 'elise';

export interface Note {
  note: NoteType;
  duration: number;
}

export interface PianoKey {
  note: NoteType;
  keyCode: number;
  keyLabel: string;
  type: KeyType;
}

export interface Song {
  name: SongName;
  title: string;
  notes: Note[];
}

export interface PlaybackState {
  isPlaying: boolean;
  currentSong: SongName | null;
  currentNoteIndex: number;
  currentNote: NoteType | null;
}

export interface PianoGameProps {
  className?: string;
}

export interface PianoKeyboardProps {
  onKeyPress: (note: NoteType) => void;
  activeNote?: NoteType | null;
  className?: string;
}

export interface ControlPanelProps {
  songs: Song[];
  selectedSong: SongName;
  isPlaying: boolean;
  onSongChange: (song: SongName) => void;
  onPlay: () => void;
  onStop: () => void;
  className?: string;
}

export interface InstructionsProps {
  className?: string;
}