import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

import './App.css'

interface Post {
  title:string,
  body:string
}



const queryClient = new QueryClient()

export default function AppTastack() {
  return (
    <QueryClientProvider client={queryClient}>
      <PostList />
    </QueryClientProvider>
  )
}

const getPosts = async()=>{
  const response = await fetch('https://jsonplaceholder.typicode.com/posts')
  return await response.json();
}
function PostList() {
  const {isLoading, error, data} = useQuery({
    queryKey:['posts'],
    queryFn: getPosts
  })

  return (
    <>
    {isLoading && (
      <p>Loading</p>
    )}
    {error && (
      <p>{error instanceof Error ? error.message : String(error)}</p>
    )}
     {data && data.length>0 && data.map((post:Post)=>{
      return (
        <>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      </>
      )
     })
    }
    </>
  )
}

