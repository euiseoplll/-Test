import React from 'react'
import { useSearchParams } from 'react-router-dom'

const Home = () => {
  const [query, setQuery] = useSearchParams()

  return (
    <div>
        <h1>Home Page 입니다</h1>
        <h1>{window.localStorage.getItem('nick')}님 안녕하세요</h1>
    </div>
  )
}

export default Home