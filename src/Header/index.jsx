import { useNavigate } from "react-router-dom"
import Cookies from 'js-cookie'
import './index.css'

const Header=()=>{
    const navigate=useNavigate()

    const handleLogout=()=>{
        Cookies.remove('jwt_token')
        navigate('/login')
    }


    return(
        <div className="header-container">
            <img src="/images/logo2.jpg" alt='header'    className="header-logo"/>
            <button type='button' onClick={handleLogout}  className="header-button">Logout</button>
        </div>
    )
}

export default Header