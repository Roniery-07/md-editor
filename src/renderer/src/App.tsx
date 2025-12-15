import { useState } from 'react'
import { TextEditor } from './components/TextEditor'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function App(): React.JSX.Element {
  const [content, setContent] = useState('')
  console.log(' ola')
  return (
    <div className="page">
      <TextEditor
        onChange={(e) => {
          console.log(content)
          setContent(e.target.value)
        }}
      />
      <div className="content">
        <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
      </div>
    </div>
  )
}

export default App
