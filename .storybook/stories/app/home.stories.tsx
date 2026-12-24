import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Page from '../../../src/services/app/page/home'

const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Picked: Story = {
  name: '크기를 맞춘 뒤',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '에어컨 배관 70' }))
    await userEvent.click(canvas.getByRole('button', { name: '벽 두께 300mm' }))
    await expect(canvas.getByRole('slider', { name: '지름' })).toHaveValue('70')
    await expect(canvas.getByRole('link', { name: '이 크기로 문의' })).toBeVisible()
  },
}
