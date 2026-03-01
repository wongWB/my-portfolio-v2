import Cards from "./cards"
import { EDU_TITLE, EDU_TXT, EDU_TITLE_2, EDU_TXT_2 } from "./constants"
function Education() {
    const eduTitle = EDU_TITLE
    const eduTxt = EDU_TXT
    const eduTitle2 = EDU_TITLE_2
    const eduTxt2 = EDU_TXT_2 

  return (
    <>
    
    <div className="education">
      <h1 className="section-title">Education</h1>
        <Cards cardTitle={eduTitle} cardText={eduTxt} />

        <Cards cardTitle={eduTitle2} cardText={eduTxt2} /> 

    </div>
    </>
  )
}   

export default Education