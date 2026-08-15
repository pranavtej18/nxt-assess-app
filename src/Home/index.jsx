

import{useNavigate} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home =()=>{
  const navigate = useNavigate()
    const max=()=>{
        navigate('/assessment',{replace:true})
    }

    return(
        <div className="home-container">
            <Header/>
                 <div className="home-main">

                <div className="instructions-card">
            <h1>Instructions</h1>
            <p><span>1.</span>Total questions:10</p>
            <p><span>2.</span>Type of Questions:MCQs</p>
            <p> <span>3.</span>Duration:10</p>
            <p><span>4.</span>Marking Scheme:Every correct response get 1 Mark</p>
            <p><span>5.</span>All progress willbe lost if you reload during the assessment </p>
            <button onClick={max}   className="start-assessment-button">start Assessment</button>
            </div>
            <div className="home-image-container">
                <img src="/images/Homee.jpg" alt='Home'/>
        </div>
        </div>
        </div>
    )
}
 

export default Home