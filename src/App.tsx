import './App.css'
import Header from './components/header'
import Section from './components/section'
import content from './content'

function App() {

  return (
    <>
      <Header />
      {content.sections.map((section, i) => (
        <Section key={i} section={section} />
      ))}
    </>
  )
}

export default App
