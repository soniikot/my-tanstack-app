import { useEffect, useState } from 'react'

import './App.css'
interface Post {
  id: number;
  title:string,
  body:string
}

function App() {
  const [posts, setPosts] = useState<Post[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | string>(null)

  useEffect( ()=>{
    const fetchData = async()=>{
      try{
      const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      const data = await response.json();
      setLoading(false);
      setPosts(data)
      }
      catch(error:unknown){
        setLoading(false)
        if (error instanceof Error){
        setError(error.message)
        }
      }
    }
    fetchData();
  },[])
console.log(posts)
  return (
    <>
    {loading && (
      <p>Loading</p>
    )}
    {error && (
      <p>{error}</p>
    )}
     {posts && posts.length>0 && posts.map((post)=>(
      <div key={post.id}>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      </div>
     ))
    }
    </>
  )
}

export default App
