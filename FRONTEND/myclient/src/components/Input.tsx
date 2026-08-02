import { styled } from 'styled-components'
import React from 'react'
import type { Path, UseFormRegister } from "react-hook-form"
import { type LoginFormVale } from '../types/loginForm'

type InputProps = {
  label: Path<LoginFormVale>
  register: UseFormRegister<LoginFormVale>
  required: boolean,
  placeholder?:string,
  type?:string
}


const CustomInput = styled.input`
outline:1px solid #025375;
border-radius:5px;
padding:3px;
fontSize:18px;
width:100%;
margin-top:8px;`



function Input({placeholder, label, register, required, type}:InputProps) {
  return (
    <div className='mt-3'>
        <label>{label}</label>
        <CustomInput placeholder={placeholder} {...register(label, {required})} type={type ? type : 'text'}  />
    </div>
  )
}

export default Input