
import Top from "./Top"

import Bottom from "./Bottom"

function Card({image,name,price}) {
  return (
    <div className="card">
    <Top image={image} />
    <Bottom name={name} price={price} />
    </div>
  )
}

export default Card