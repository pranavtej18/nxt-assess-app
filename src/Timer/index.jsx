import {useEffect, useState} from 'react'

const Timer = props => {
  const{onTimeUp}=props
  const [timeLeft, setTimeLeft] = useState(10 * 60)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 0) {
          clearInterval(timer)
          onTimeUp()
          return 0
        }

        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div>
     {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
    </div>
  )
}

export default Timer