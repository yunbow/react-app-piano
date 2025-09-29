import type { Meta, StoryObj } from '@storybook/react';
import { PianoKey } from '../../features/piano-game/components/PianoKey';

const meta: Meta<typeof PianoKey> = {
  title: 'Features/PianoGame/Components/PianoKey',
  component: PianoKey,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['white', 'black'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const WhiteKey: Story = {
  args: {
    note: 'C',
    keyLabel: 'A',
    type: 'white',
    onPress: () => {},
  },
};

export const BlackKey: Story = {
  args: {
    note: 'C#',
    keyLabel: 'W',
    type: 'black',
    onPress: () => {},
  },
};

export const ActiveWhiteKey: Story = {
  args: {
    note: 'C',
    keyLabel: 'A',
    type: 'white',
    isActive: true,
    onPress: () => {},
  },
};

export const ActiveBlackKey: Story = {
  args: {
    note: 'C#',
    keyLabel: 'W',
    type: 'black',
    isActive: true,
    onPress: () => {},
  },
};