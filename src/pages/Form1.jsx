import React from 'react'
import { useForm } from 'react-hook-form'

export default function Form1() {
  // register - מכניס לזכרון את האינפוטים לשיגור הטופס
  // וקובע כללי וולדזציה
  //  handleSubmit - לפני הפעלת פונקציה לשיגור המידע
  // בדיקה שכל הריג'סטר עומדים בוולדזציה
  // errors - יצור לעצמו מאפיין בשם של האינפוט
  // שעישנו לו ריג'סט במקרה שיש לו טעות 
  const { register, handleSubmit, formState: { errors }, } = useForm();
// bodyData -> יכיל כג'ייסון את כל האינפוטים והתוכן שלהם
// שעשינו לו ריגקסטר
  const onSub = (bodyData) => {
    console.log(bodyData)
  }

  return (
    <div className='container'>
      <h2>Order form</h2>
      <form onSubmit={handleSubmit(onSub)} className='col-md-6'>
        <label>Name:</label>
        <input {...register("user",{required:true,minLength:2})} type="text" className='form-control' />
        {errors.user && <div className='text-danger'>* Enter valid name (min 2 chars)</div>}
        <label>Phone:</label>
        <input {...register("phone",{required:true,minLength:7})} type="tel" className='form-control' />
        {errors.phone && <div className='text-danger'>* Enter valid number (min 9 chars)</div>}
        <label>Email:</label>
        <input {...register("email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})} type="email" className='form-control' />
        {errors.email && <div className='text-danger'>* Enter valid email</div>}
        <button className='btn btn-dark mt-3'>Order</button>
      </form>
    </div>
  )
}
