import React, { useEffect,useState } from 'react'
import AddTodo from './AddTodo'

function Home() {
    const[todos,setTodos] = useState([])
    let login_user = JSON.parse(localStorage.getItem("user_details"))
    useEffect(()=>{
        const getAllTodos = async()=>{
            try {
                let response = await fetch(http://localhost:3001/todos?user_id=${login_user.id});
                let jsonResponse = await response.json();
                setTodos(jsonResponse)
            } catch (error) {   
                console.log(error);
            }
        }
        getAllTodos()
    },[todos])

    const delTodo = (id)=>{
        const deleteTodo = async()=>{
            try {
                let res = await fetch(http://localhost:3001/todos/${id},{
                    method:"DELETE"
                })
                if(res.ok){
                    console.log("deleted successfully.")
                }
            } catch (error) {
                console.log(error)
            }
        }
        deleteTodo()
    }

  return (
    <div>
      <AddTodo/>
      {
        todos.length==0?(<h1>No todos fond</h1>):(
            todos.map(item=>(
            <div key={item.id}>
                <h1>{item.todo}</h1>
                <button onClick={()=>delTodo(item.id)}>
                    del
                </button>
            </div>
        ))
        )
      }
    </div>
  )
}

export default Home


