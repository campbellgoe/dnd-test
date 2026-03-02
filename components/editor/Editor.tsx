"use client"

import { useState, useEffect } from "react"
import { DragDropContext, Droppable, resetServerContext } from "react-beautiful-dnd"
import { v4 as uuidv4 } from "uuid"

import EditorToolbar from "./EditorToolbar"
import BlockPalette from "./BlockPalette"
import Canvas from "./Canvas"
import { Block } from "./types"
import useStrictDroppable from "../../hooks/useStrictDroppable"

export default function Editor() {
  const [editorMode, setEditorMode] = useState(false)
  const [blocks, setBlocks] = useState<Block[]>([])
  const [enabled] = useStrictDroppable(false)

  useEffect(() => {
    resetServerContext()
  }, [])

  const availableBlocks = [
    { text: "text", id: "text-block" },
    { text: "image", id: "image-block" },
  ]

  const onDragEnd = (result: any) => {
    const { draggableId, source, destination } = result
    if (!destination) return

    const offset = availableBlocks.length
    const id = uuidv4()

    if (draggableId.endsWith("-block")) {
      let newBlock: Block

      if (draggableId.startsWith("text")) {
        newBlock = {
          id,
          type: "text",
          text: "This is a text block. Edit me.",
        }
      } else {
        newBlock = {
          id,
          type: "image",
          image: { src: "", alt: "" },
        }
      }

      setBlocks((prev) => {
        const copy = [...prev]
        copy.splice(destination.index - offset + 1, 0, newBlock)
        return copy
      })

      return
    }

    // reorder existing
    setBlocks((prev) => {
      const copy = [...prev]
      const moved = copy.splice(source.index - offset, 1)[0]
      copy.splice(destination.index - offset, 0, moved)
      return copy
    })
  }

  return (
    <>
      <EditorToolbar
        editorMode={editorMode}
        toggle={() => setEditorMode((v) => !v)}
      />

      <DragDropContext onDragEnd={onDragEnd}>
        {enabled && (
          <Droppable droppableId="blocks">
            {(provided) => (
              <>
                {editorMode && (
                  <BlockPalette blocks={availableBlocks} />
                )}

                <Canvas
                  innerRef={provided.innerRef}
                  droppableProps={provided.droppableProps}
                  placeholder={provided.placeholder}
                  blocks={blocks}
                  setBlocks={setBlocks}
                  editorMode={editorMode}
                  offset={availableBlocks.length}
                />
              </>
            )}
          </Droppable>
        )}
      </DragDropContext>
    </>
  )
}