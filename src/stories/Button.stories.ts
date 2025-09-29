import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'stop'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: '再生',
    variant: 'primary',
  },
};

export const Stop: Story = {
  args: {
    children: '停止',
    variant: 'stop',
  },
};

export const Disabled: Story = {
  args: {
    children: '再生',
    disabled: true,
  },
};