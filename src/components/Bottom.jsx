import {Handbag} from 'lucide-react'

function Bottom({name,price}) {
  return (
    <div className='ft'>
        <div className='1st'>
        <h3>{name}</h3>
        <p>Nike</p>
        </div>
        <div className='snd'>
        <h3>{price}$</h3>
        <div className='cart'>
            <Handbag />
        </div>
        </div>
    </div>
  )
}

export default Bottom