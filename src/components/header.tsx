//import React from 'react'
import Info from  './info'
import Introduction from './introduction'
import { MYNAME, MYEMAIL, MYPHONE, MYCOUNTRY, MYLINKEDINURL, MYGITHUBURL, MYOTHERINFO, INTRO_TXT } from './constants'
function Header() {

  const myName = MYNAME
  const myEmail = MYEMAIL
  const myPhone = MYPHONE
  const myCountryNName = MYCOUNTRY
  const myLinkedinUrl = MYLINKEDINURL
  const myGitHubUrl = MYGITHUBURL
  const myOtherInfoTxt = MYOTHERINFO
  const introductionText = INTRO_TXT
  return (
    <>
    <header className='header'>
      <h1>Hi, I'm {myName}</h1>
      <Info name={myName} email={myEmail} phone={myPhone} countryNName={myCountryNName} linkedinUrl={myLinkedinUrl} gitHubUrl={myGitHubUrl} otherInfoTxt={myOtherInfoTxt}/>
    </header>
    <div >
      <Introduction IntroductionText={introductionText} />
    </div>
    </>
  )
}

export default Header
