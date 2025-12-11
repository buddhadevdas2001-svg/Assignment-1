import {useState} from 'react'

const faqs=[
    {q: "What is React?", a: "A JavaScript library for building UTs."},
    {q: "What is useState?", a: "A hook to manage component state."},
    {q: "What is JSX?", a: "A syntax extension for writing UI markup."}
];
export default function Accordion() {
    const [openIndex, setOpenIndex]= useState(null);
    

    const toggle = (index) => {setOpenIndex(index===openIndex ? null : index);}

  return (
    <div>
      {faqs.map((item,index)=>(
        <div key={index}>
            <h4 onClick={()=> toggle(index)} style={{cursor: "pointer"}}>{item.q}</h4>
            {openIndex === index && <p>{item.a}</p> }
        </div>
      ))}
    </div>
  )
}
