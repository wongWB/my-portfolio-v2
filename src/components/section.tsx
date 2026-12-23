import Cards from "./cards"
import type { SectionContent } from "../content"

function Section({ section }: { section: SectionContent }) {
  return (
    <div className="content-section">
      <h1 className="section-title">{section.title}</h1>
      {section.cards.map((card, i) => (
        <Cards key={i} cardTitle={card.title} cardText={card.details.join("\n\n")} />
      ))}
    </div>
  )
}

export default Section
