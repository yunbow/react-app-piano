import type { Meta, StoryObj } from '@storybook/react';
import { PlaybackControls } from '../../features/piano-game/components/PlaybackControls';

const meta: Meta<typeof PlaybackControls> = {
  title: 'Features/PianoGame/Components/PlaybackControls',
  component: PlaybackControls,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const NotPlaying: Story = {
  args: {
    isPlaying: false,
    onPlay: () => {},
    onStop: () => {},
  },
};

export const Playing: Story = {
  args: {
    isPlaying: true,
    onPlay: () => {},
    onStop: () => {},
  },
};