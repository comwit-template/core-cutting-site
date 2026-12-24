import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/admin/page/sizes'
import { site } from '../../mocks/api/admin-site'

const meta = {
  id: 'admin-sizes',
  title: '어드민/구멍 크기',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.sizes } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Wrong: Story = {
  name: '지름을 비웠을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.clear(await canvas.findByRole('textbox', {
        name: `${sampleData.content.hole.presets[0].name} 지름 mm`,
      }))
    await userEvent.click(canvas.getAllByRole('button', { name: '저장' })[0])
    await expect((await canvas.findAllByText('지름을 숫자로 적어 주세요.'))[0]).toBeVisible()
    await expect(site.save).not.toHaveBeenCalled()
  },
}
