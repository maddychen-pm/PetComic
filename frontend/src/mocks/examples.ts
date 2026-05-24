import type { ApiResponse } from '@/types/api'
import type { ExamplesListData } from '@/types/example'

const panel = (id: string, n: number) => `/static/examples/${id}-p${n}.png`

export function mockGetExamples(): ApiResponse<ExamplesListData> {
  return {
    code: 200,
    message: 'success',
    data: {
      items: [
        {
          id: 'ex-001',
          title: '橘猫的偷吃计划',
          pet_name: '年糕',
          style: 'q_cartoon',
          cover_url: '/static/examples/ex-001-cover.png',
          panels_preview: [
            panel('ex-001', 1),
            panel('ex-001', 2),
            panel('ex-001', 3),
            panel('ex-001', 4),
          ],
        },
        {
          id: 'ex-002',
          title: '柯基今天又不听话',
          pet_name: '土豆',
          style: 'japanese_manga',
          cover_url: '/static/examples/ex-002-cover.png',
          panels_preview: [
            panel('ex-002', 1),
            panel('ex-002', 2),
            panel('ex-002', 3),
            panel('ex-002', 4),
          ],
        },
        {
          id: 'ex-003',
          title: '银渐层的午后阳光',
          pet_name: '团子',
          style: 'watercolor',
          cover_url: '/static/examples/ex-003-cover.png',
          panels_preview: [
            panel('ex-003', 1),
            panel('ex-003', 2),
            panel('ex-003', 3),
            panel('ex-003', 4),
          ],
        },
        {
          id: 'ex-004',
          title: '妮妮的叫早与装睡',
          pet_name: '妮妮',
          style: 'q_cartoon',
          cover_url: '/static/examples/ex-004-cover.png',
          panels_preview: [
            panel('ex-004', 1),
            panel('ex-004', 2),
            panel('ex-004', 3),
            panel('ex-004', 4),
          ],
        },
      ],
    },
  }
}
