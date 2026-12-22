/// <reference types='vite/client' />

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, fn, within } from 'storybook/test';
import AutoRefreshControls from '../app/components/AutoRefreshControls';

const meta: Meta<typeof AutoRefreshControls> = {
  title: 'Components/AutoRefreshControls',
  component: AutoRefreshControls,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const KeyboardInterval: Story = {
  args: {
    autoRefreshEnabled: true,
    refreshIntervalMs: 60000,
    setRefreshIntervalMs: fn(),
    handleRefresh: fn(),
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Refresh interval slider' }) as HTMLInputElement;

    await expect(slider).toHaveAttribute('aria-valuetext', '60 seconds');
    slider.focus();
    if (import.meta.env.MODE === 'test') {
      const { userEvent: browser } = await import('vitest/browser');
      await browser.keyboard('{ArrowRight}');
    } else {
      // Standalone Storybook synthesizes keys without native range stepping.
      await userEvent.keyboard('{ArrowRight}');
      slider.stepUp();
      await fireEvent.input(slider);
    }
    await expect(slider).toHaveAttribute('aria-valuetext', '2 minutes');
  },
};
