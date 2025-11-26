import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'

const Board = () => {
    const [boardList, setBoardList] = useState([]);
    const inputNum = useRef();

    useEffect(() => {
        axios.get('http://localhost:3000/boards/list')
        .then((res) => {
        setBoardList(res.data);
        console.log(boardList)
        })
        .catch((err) => {
        console.error(err);
        })
    }, []);



    const tryDelete = () => {
        const deleteNum = inputNum.current.value;
        axios.delete('http://localhost:3000/boards/delete/'+deleteNum)
        .then((res) => {
            console.log(res)
            // 주소값에 대한 새로고침
            window.location.href='/board'
        })
        .catch((err) => {
        console.error(err);
        })
    }
  return (
    <div>
        <h1>Board Blog</h1>

        <table border={1}>
            <thead>
                <tr>
                    <th>게시물 번호</th>
                    <th>제목</th>
                    <th>작성자</th>
                </tr>
            </thead>
            <tbody>
                {boardList.map((item) => (
                    <tr key = {item.board_Num}>                    
                        <td>{item.board_Num}</td>
                        <td>{item.title}</td>
                        <td>{item.user_id}</td>
                    </tr>
                ))}
                
            </tbody>
        </table>
        <hr />
        삭제할 번호 입력 : <input ref={inputNum} />
        <button onClick={tryDelete}>삭제</button>
    </div>
  )
}

export default Board