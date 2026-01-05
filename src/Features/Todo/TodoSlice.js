import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [
    {
      id: 1,
      text: "Hello Jii"
    }
  ]
}

export const todoSliice= createSlice({
    name:"todos", // yaha per naam important ha properte kuch bhi hoo sakta ha 
    initialState,
    reducers :{ 
 // ye reducers create huya ha , eske ander property or function aata han 
        addTodo: (state , action )=>{

            const todo ={   // eske ander ak todo Create kro 
                id: nanoid(),
                text: action.payload,
            }
            state.todos.push(todo)
        },
        removeTodo: (state , action)=>{
            state.todos= state.todos.filter((todo)=> todo .id !== action.payload)
        }

    }  
})
export const {addTodo, removeTodo} = todoSliice.actions

export default todoSliice.reducer