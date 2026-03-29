import {Heart} from 'lucide-react'

function Top({image}) {
  return (
    <div className='top '>
        <img src={image} alt='logo' className='logos'/>
       <div className='logo'>
        <Heart className='lg'/>
       </div>
    </div>
  )
}

export default Top