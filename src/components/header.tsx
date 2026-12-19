//import React from 'react'
import Info from  './info'
import Introduction from './introduction'
import content from '../content'

function Header() {
  const { profile } = content
  return (
    <>
    <header className='header'>
      <h1>Hi, I'm {profile.name}</h1>
      <Info name={profile.name} email={profile.email} phone={profile.phone} countryNName={profile.country} linkedinUrl={profile.linkedinUrl} gitHubUrl={profile.githubUrl} otherInfoTxt={profile.otherInfo}/>
    </header>
    <div >
      <Introduction IntroductionText={profile.introduction} />
    </div>
    </>
  )
}

export default Header
