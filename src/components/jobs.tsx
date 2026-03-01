import Cards from "./cards"
import { ADMIN_TITLES, ADMIN_TXT, MOBIO_TITLES, MOBIO_TXT, NTU_TITLES, NTU_TXT } from "./constants"
function Jobs() {
    const ntuTitle = NTU_TITLES
    const mobioTitle = MOBIO_TITLES
    const ntuTxt = NTU_TXT
    
    const mobioTxt = MOBIO_TXT
    const adminTitle = ADMIN_TITLES
    const adminTxt = ADMIN_TXT
    return (
        <>
        <div className="jobs-section">
            <h1 className="section-title">Jobs</h1>
            <Cards cardTitle={ntuTitle} cardText={ntuTxt} />
            <Cards cardTitle={mobioTitle} cardText={mobioTxt} />
        </div>
        <div className="jobs-section">
            <h1 className="section-title">Administrative Experience</h1>
            <Cards cardTitle={adminTitle} cardText={adminTxt} />
        </div >
        </>
    )
}

export default Jobs