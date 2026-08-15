
import {useState} from 'react'
import cookies from 'js-cookie'
import {useNavigate} from 'react-router-dom'
import './index.css'

const Loginform=()=>{

const[username,setusername]=useState("")
const[password,setpassword]=useState("")
 const [showSubmitError, setShowSubmitError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const[showPassword,setshowPassword]=useState(false)
const navigate=useNavigate()

const onChangepassword=event=>{
    setpassword(event.target.value)
}

const onChangeusername=event=>{
    setusername(event.target.value)
}

    const renderpassword=()=>(
        <>
        <label htmlFor="password" className='input-container label'>Password</label>
        <input placeholder="Enter Password" type={ showPassword ? "text" : "password"} id="password" value={password} onChange={onChangepassword} />
        
        
        </>
    )

    const renderUsername=()=>(
        <>
        <label htmlFor="username" className='input-container label'>USERNAME</label>
        <input placeholder="Enter Username" type="text" id="username" value={username} onChange={onChangeusername} />
        
        
        </>
    )

    const onSubmitsuccess=(jwttoken)=>{
        cookies.set("jwt_token",jwttoken,{expires:30})
        navigate("/",{replace:true})
    }

    const onsubmitfailure=(errmsge)=>{
setShowSubmitError(true)
setErrorMsg(errmsge)
    }

    const submitform=async (event)=>{
event.preventDefault()
 const userdetails={username,password}
   const url="https://apis.ccbp.in/login"
   const options ={
    method:"POST",
    body:JSON.stringify(userdetails),
   }
   const response=await fetch(url,options)
   const data=await response.json()
   if(response.ok){
    onSubmitsuccess(data.jwt_token)
   }else{
    onsubmitfailure(data.error_msg)
   }
    }
    return(
<div  className="login-page">
<form   className="login-form" onSubmit={submitform}>
    <img src="/images/loginn.jpg" alt='login'   className="login-image"/>
<div className="input-container">{renderUsername()}</div>
<div className="input-container">{ renderpassword()}</div>
 <button type="button" className="show-password-container"
 onClick={() => setshowPassword(prev => !prev)}
>
 {showPassword ? '✓ Show Password' : 'Show Password'}
</button>
<button type="submit" 
                    className="login-button">Login</button>
{showSubmitError && <p className="error-message">{errorMsg}</p>}



</form>




</div>



    )
}


export default Loginform