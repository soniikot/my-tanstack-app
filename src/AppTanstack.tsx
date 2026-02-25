import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

interface Post {
  id: number;
  title:string,
  body:string
}

const queryClient = new QueryClient();

export default function AppTanstack (){
  return (
    <QueryClientProvider client={queryClient}>
      <Posts/>
    </QueryClientProvider>

  )
}

const fetchData = async()=>{
  const response = await fetch('https://jsonplaceholder.typicode.com/posts')
  return await response.json();
}

function Posts() {
  const {isLoading, data, error}= useQuery<Post[], Error>({
    queryKey:['posts'],
    queryFn: fetchData 
  })


  return (
    <>
    {isLoading && (
      <p>Loading</p>
    )}
    {error && (
      <p>{error.message}</p>
    )}
     {data && data.length>0 && data.map((post)=>(
      <div key={post.id}>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      </div>
     ))
    }
    </>
  )
}
