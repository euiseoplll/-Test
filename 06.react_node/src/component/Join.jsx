import React from 'react'
import axios from 'axios'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'


const Join = () => {
    const inputId = useRef()
    const inputPw = useRef()
    const inputNick = useRef()

    const nav = useNavigate();

    const tryJoin = () => {
        // 1. 사용자가 입력한 ID, PW, Nick 가져오기
        // 2. 가져온 값을 Node로 넘기기
        // http://localhost:3000/join --> 비동기 통신 방법(axios, fetch)
        axios.post('http://localhost:3000/join',{
            inputId: inputId.current.value,
            inputPw: inputPw.current.value,
            inputNick: inputNick.current.value
        })
        .then((res)=>{
            console.log(res)
            alert(res.data)
            nav('/login')
            // Login
        })
        .catch((err)=>{
            console.log(err)
        })
    }
  return (
    <div>
        <h3>Join</h3>
            ID : <input ref={inputId}/>
            <br></br>
            PW : <input ref={inputPw}/>
            <br></br>
            NICK : <input ref={inputNick}/>
            <br></br>
            <button onClick={tryJoin}>회원가입</button>

    </div>
  )
}

export default Join