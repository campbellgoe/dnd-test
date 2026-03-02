export type TextBlock = {
  id: string
  type: "text"
  text: string
}

export type ImageBlock = {
  id: string
  type: "image"
  image: {
    src: string
    alt?: string
  }
}

export type Block = TextBlock | ImageBlock