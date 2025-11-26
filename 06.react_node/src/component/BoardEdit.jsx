import React from 'react'
import axios from 'axios';
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom';

const BoardEdit = () => {
    const nav = useNavigate();
    const inputTitle = useRef()
    const inputContent = useRef()
    const nick = window.localStorage.getItem("nick");
    const tryEdit = () =>{
        axios.post('http://localhost:3000/boards',{
            user_nick: nick,
            inputTitle: inputTitle.current.value,
            inputContent: inputContent.current.value
        })
        .then((res)=>{
            console.log(res)
            if(res.data.result == 1){
                alert('작성 성공')
                nav('/board')
            }
            else{
                alert('작성 실패')
            }
        })
        .catch((err)=>{
            console.log(err)
        })
    }
  return (
    <div>
        <h1>블로그 게시물 작성 페이지</h1>
        제목 : <input ref={inputTitle} />
        <br />
        <br />
        <textarea cols={30} rows={20} ref={inputContent}></textarea>
        <br />
        <button onClick={tryEdit}>작성완료</button>
    </div>
  )
}

export default BoardEdit