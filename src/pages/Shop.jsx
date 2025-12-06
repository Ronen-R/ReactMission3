import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Shop() {
  const [list,setList] = useState([])
  const [loading,setLoading] = useState(false);

  useEffect(() => {
    doApi();
  },[])

  const doApi = async() => {
    const url = "http://fs1.co.il/bus/shop.php";
    try{
      setLoading(true);
      const {data} = await axios.get(url);
      console.log(data);
      setList(data);
      setLoading(false);
    }
    catch(Err){
      console.log(Err)
    }
  }

  return (
    <div className='container'>
      <h2>Shop list:</h2>
      {loading && <h3>Loading...</h3>}
      <ul>
        {list.map(item => {
          return (
            <li key={item.id}>{item.name} - {item.price} nis</li>
          )
        })}
      </ul>
    </div>
  )
}
