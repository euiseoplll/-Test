import React from 'react'
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom'
import axios from 'axios';


const Login = () => {
  const inputId = useRef();
  const inputPw = useRef();
  const nav = useNavigate();
  const tryLogin = () => {
    axios.post('http://localhost:3000/login',{
            inputId: inputId.current.value,
            inputPw: inputPw.current.value,
        })
        .then((res)=>{
            console.log(res)
            if(res.data.result ==1){
              // Login 성공
              // storage : 브라우저 저장공간
              window.localStorage.setItem("nick", res.data.nick)
              nav('/')
              
            }
            else{
              // 로그인 실패
              alert("로그인 실패 아이디 또는 비밀번호를 확인해 주세요")
            }
        })
        .catch((err)=>{
            console.log(err)
        })
  }


  return (
    <div>
        <h1>Login 페이지</h1>
        <p>ID : <input ref={inputId}></input></p>
        <p>PW : <input ref={inputPw}></input></p>
        <button onClick={tryLogin}>로그인 시도</button> 
    </div>
  )
}

export default Login