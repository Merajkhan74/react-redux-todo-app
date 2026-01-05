import { Provider } from 'react-redux'
import { store } from './App/Store'

import './App.css'
import AddTodo from './Component/AddTodo'
import Todos from './Component/Todos'

function App() {


  return (
    <Provider store={store} >
      <h1 className='font-bold text-2xl'>Todo Apps </h1>
      <AddTodo/>
      <Todos/>
    </Provider>
  )
}

export default App
