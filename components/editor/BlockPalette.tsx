import { Draggable } from "react-beautiful-dnd"

export default function BlockPalette({ blocks }) {
  return (
    <div>
      {blocks.map((block, index) => (
        <Draggable
          key={block.id}
          draggableId={block.id}
          index={index}
        >
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
            >
              {block.text}
            </div>
          )}
        </Draggable>
      ))}
    </div>
  )
}