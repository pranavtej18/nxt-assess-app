import {useLocation, useNavigate} from 'react-router-dom'
import './index.css'
const Results = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const {score, timeUp} = location.state

  const handleReattempt = () => {
    navigate('/assessment',{replace:true})
  }

  return (
    <div className="results-page">

      <div className="results-card">
      {timeUp ? (
        <img  src="images/Time_Upp.jpg" alt="timeup"   className="result-image"/>
      ):(
        <img  src="images/Submit_Vieww.jpg" alt="timeup"  className="result-image"/>
      )}
      {timeUp && <h1   className="result-title">Time's Up!</h1>}

      {!timeUp && <h2  className="result-title">Assessment Completed</h2>}

      {timeUp && (
          <p className="result-description">
            You did not complete the assessment within the time.
          </p>
        )}


      <p className="score-text"> Your Score:<span> {score}</span></p>

      <button onClick={handleReattempt}  className="reattempt-button">
        Reattempt
      </button>
    </div>
    </div>
  )
}

export default Results