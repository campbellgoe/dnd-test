import styled from "styled-components"
import BlockRenderer from "./BlockRenderer"
import { Block } from "./types"

const DropArea = styled.div`
  border: 1px dashed black;
  padding: 16px;
`

type Props = {
  innerRef: any
  droppableProps: any
  placeholder: any
  blocks: Block[]
  setBlocks: any
  editorMode: boolean
  offset: number
}

export default function Canvas({
  innerRef,
  droppableProps,
  placeholder,
  blocks,
  setBlocks,
  editorMode,
  offset,
}: Props) {
  return (
    <DropArea ref={innerRef} {...droppableProps}>
      {blocks.map((block, index) => (
        <BlockRenderer
          key={block.id}
          block={block}
          index={index}
          offset={offset}
          setBlocks={setBlocks}
          editorMode={editorMode}
        />
      ))}
      {placeholder}
    </DropArea>
  )
}