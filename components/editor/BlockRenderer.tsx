import { Draggable } from "react-beautiful-dnd"
import { Block } from "./types"

export default function BlockRenderer({
  block,
  index,
  offset,
  setBlocks,
  editorMode,
}) {
  const Wrapper = editorMode ? Draggable : ({ children }) => <div>{children}</div>

  const content = (() => {
    if (block.type === "text") {
      return editorMode ? (
        <textarea
          value={block.text}
          onChange={(e) =>
            setBlocks((prev) => {
              const copy = [...prev]
              copy[index].text = e.target.value
              return copy
            })
          }
        />
      ) : (
        <pre>{block.text}</pre>
      )
    }

    if (block.type === "image") {
      return <img src={block.image.src} />
    }

    return null
  })()

  if (!editorMode) return content

  return (
    <Draggable draggableId={block.id} index={index + offset}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {content}
        </div>
      )}
    </Draggable>
  )
}