import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/app/page/home'

const { presets, thicknesses } = sampleData.content.hole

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
    await userEvent.click(await canvas.findByRole('button', { name: `${presets[0].name} ${presets[0].diameter}` }))
    await userEvent.click(canvas.getByRole('button', { name: `벽 두께 ${thicknesses[0]}mm` }))
    await expect(canvas.getByRole('slider', { name: '지름' })).toHaveValue(String(presets[0].diameter))
    await expect(canvas.getByRole('link', { name: '이 크기로 문의' })).toBeVisible()
  },
}
