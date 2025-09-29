import type { Meta, StoryObj } from '@storybook/react';
import { PianoGame } from '../../features/piano-game/PianoGame';

const meta: Meta<typeof PianoGame> = {
  title: 'Features/PianoGame/PianoGame',
  component: PianoGame,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};