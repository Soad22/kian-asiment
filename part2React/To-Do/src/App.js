// import logo from './logo.svg';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import './App.css';
import TodoList from './component/TodoList';
import { TodosContext } from './context/TodosContext';
import { useState } from 'react';
import MySnackBar from './component/MySnackBar'
// others
import { v4 as uuidv4 } from 'uuid';
import { ToastContext } from './context/ToastContext';
const theme = createTheme ({
//   typography: {
//     // fontFamily
//   },
  palette:{
    primary:{
      main: "#dd2c00"
    }
  }
})
const initialTodos = [
    {
        id: uuidv4() ,
        title:"1",
        details: "hgfjtgjfjf",
        isCompleted: false,
    },
    {
        id: uuidv4() ,
        title:"قراءة كتاب",
        details: "باتتااتبالبغا",
        isCompleted: false,
    }
]
function App() {
      const [todos, setTodos]=useState(initialTodos)
       const [open, setOpen] = useState(false);
       const [message, setMessage] = useState("");
       function showHideToast(message){
        setOpen(true)
        setMessage (message)
        setTimeout(() => {
          setOpen(false)
        },2000)
       }
    return (
      <ThemeProvider theme={theme} >
      <ToastContext.Provider value={{showHideToast /*showHideToast:showHideToast */}}>
        <div className='App'> 
          <MySnackBar open ={open} message ={message}/>
          <TodosContext.Provider value={{todos, setTodos}}
          // value={{todos:todos, setTodos:setTodos}}
          >
              <TodoList />
          </TodosContext.Provider>
        </div>
      </ToastContext.Provider>
</ThemeProvider>
    )
}
export default App;
