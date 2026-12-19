import portfolio from './portfolio.json'

export type CardContent = {
  title: string
  details: string[]
}

export type SectionContent = {
  title: string
  cards: CardContent[]
}

export type Profile = {
  name: string
  email: string
  phone: string
  country: string
  linkedinUrl: string
  githubUrl: string
  otherInfo: string
  introduction: string
}

export type PortfolioContent = {
  profile: Profile
  sections: SectionContent[]
}

// Typing the JSON here means `npm run build` fails with a clear error
// if portfolio.json is missing a field or has a typo in a field name.
const content: PortfolioContent = portfolio

export default content
