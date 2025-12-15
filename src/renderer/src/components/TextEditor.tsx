interface TextEditorProps {
  className?: string
  onChange?: (e) => void
}

export const TextEditor: React.FC<TextEditorProps> = ({ className, onChange }: TextEditorProps) => {
  return (
    <div>
      <textarea className={`editor ${className}`} onChange={onChange}></textarea>
    </div>
  )
}
