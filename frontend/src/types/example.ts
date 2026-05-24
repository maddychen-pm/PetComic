export type ComicStyle = 'japanese_manga' | 'q_cartoon' | 'watercolor'

export interface ExampleComic {
  id: string
  title: string
  pet_name: string
  style: ComicStyle
  cover_url: string
  panels_preview: string[]
}

export interface ExamplesListData {
  items: ExampleComic[]
}
