import type { Meta, StoryObj } from '@storybook/react';
import { Select } from '../components/Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const songOptions = [
  { value: 'twinkle', label: 'きらきら星' },
  { value: 'ode', label: '喜びの歌' },
  { value: 'sakura', label: 'さくら' },
  { value: 'elise', label: 'エリーゼのために' },
];

export const Default: Story = {
  args: {
    value: 'twinkle',
    options: songOptions,
    onChange: () => {},
  },
};