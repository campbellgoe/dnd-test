type Props = {
  editorMode: boolean
  toggle: () => void
}

export default function EditorToolbar({ editorMode, toggle }: Props) {
  return (
    <button onClick={toggle}>
      {editorMode ? "Preview" : "Editor"}
    </button>
  )
}