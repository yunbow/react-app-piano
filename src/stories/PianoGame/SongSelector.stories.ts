import type { Meta, StoryObj } from '@storybook/react';
import { SongSelector } from '../../features/piano-game/components/SongSelector';
import { SONGS } from '../../Config';

const meta: Meta<typeof SongSelector> = {
  title: 'Features/PianoGame/Components/SongSelector',
  component: SongSelector,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    songs: SONGS,
    selectedSong: 'twinkle',
    onSongChange: () => {},
  },
};