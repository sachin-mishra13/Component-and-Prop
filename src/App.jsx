import Card from "./components/Card"



function App() {
const data=[
  {
    image:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR1VCE6ulb0fHr1M4qW4I1Dc9iNYWg1ThcPi5OHGV3yptUTCEWgkFcYJ6-JqOt2w2sCRfSmKlvkv-M24NkeTjNg7s04UTpLfMoEcECnkaAolOBG-4K4SztmHaRrdd7Xb-69F06-gQ&usqp=CAc',
    name:'Air Force 1 Low Superstar',
    price:59,
    
  },
  {
    image:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQpJbfB3jrvhYvAnDJciWhJ3YpOtqrpeTQoxppd0yfNO5hZlMBZDzeGInhR3y_ePqTTCwdSf-qfOYLupzEgUY3JdUB1SfJZDcDQTRVUls6P77kuSltYCcmTAzh7BbFrqc3ybrWflQ&usqp=CAc',
    name:'Air Force 2 Low Superstar',
    price:60,
    
  },
  {
    image:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRQNs7uOVBcuEnhy8ISfFFYp2prIkDlCxDI9-230D2lEP1WE0vRgXMOpadk39rG_k3RRI-9rdxjIfjFCuoUoRhWKME4GVjvZkFj9stvVSpJuT3IPib_LIrF7e0_YZJo0GYZRaK4714&usqp=CAc',
    name:'Air Force 3 Low Superstar',
    price:69,
    
  },
  {
    image:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQF-aFfyhl7StWoquZKoS7jQJUOXEKJO6R-l1-dPnRh7IGxulxc-znv5jmgpT5o8vPw9cocFsRgkLdgtMC8gDiE6xAT0o1COEnIqTYrS2v3bhO5gqFQUYGsrTTqqUpa_vJQsKve6qE&usqp=CAc',
    name:'Air Force 4 Low Superstar',
    price:67,
    
  },
  ]
  
  return (
    <div className="app">
    {data.map((item,index)=>(

      <Card key={index} image={item.image} name={item.name} price={item.price}/>
    ))}

     
    </div>
  )
}

export default App
