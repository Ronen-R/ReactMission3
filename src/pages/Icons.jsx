import React from 'react'
import { BsAirplaneFill } from "react-icons/bs";
import { VscRobot } from "react-icons/vsc";
import { toast } from 'react-toastify';

export default function Icons() {

  const onBtnClick = () => {
    toast.success("Message work 22222");
    toast.error("Message red 3333");
    toast.warning("Message yellow 44444");
    toast.info("Message blue 5555");
  }

  return (
    <div className='container'>
      <span data-tooltip-id="my-tooltip" data-tooltip-content="Hello world!">hello </span>
      <h1 >Icons</h1>
      <BsAirplaneFill style={{
        fontSize:"4em",
        color:"red"
        
        }} />
      <BsAirplaneFill className='display-1 text-success bg-warning p-2 rounded-circle' />
      <VscRobot className='display-1 text-success bg-warning p-2 rounded-circle'/>
      <div>
        <button data-tooltip-id="my-tooltip"  data-tooltip-content="Hello world!" onClick={onBtnClick} className='btn btn-dark mt-3'>Show message</button>
      </div>
    </div>
  )
}

// icons list : 
// https://react-icons.github.io/react-icons/icons/bs/