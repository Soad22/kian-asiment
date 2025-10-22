import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { useContext } from 'react';
import { TodosContext } from '../context/TodosContext';
export default function Todo( {todo, showeDelet, showeUpdate}){
    const {todos, setTodos} = useContext(TodosContext);
    function handelCheckClick(){
        const updatedTodos = todos.map((t)=>{
            // eslint-disable-next-line eqeqeq
            if (t.id == todo.id){
                t.isCompleted = !t.isCompleted
            }
            return t;
        });
        setTodos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos));

    }

//   update 
    function handleUpdateClick ()  {
        showeUpdate(todo)
  } ;
    //delete
    function handleDeleteClick() {
        showeDelet(todo)
    }
    return(
        <>
            <Card  sx={{ minWidth: 275 , background: "#283593b0" , margin:"20px 0"}}>
                <CardContent>
                    <Grid container spacing={2} className="todoCard">
                        <Grid  size={8} style={{textAlign:"right", color:"#FFF"}}>
                            <Typography  variant="h5"  gutterBottom style={{ textDecoration: todo.isCompleted? "line-through": "none"}}>{todo.title}</Typography>
                            <Typography style={{fontSize:"17px"}} gutterBottom sx={{ }}>{todo.details}</Typography>
                        </Grid>
                        <Grid size={4} display="flex" justifyContent="space-around" alignItems="center">
                            <IconButton className='iconButton' aria-label="Check" onClick={handelCheckClick}
                            style={{border: "3px solid #8bc34a" ,
                              background: todo.isCompleted ? "#8bc34a" : "#fff" , 
                             color: todo.isCompleted ? "#fff" : "#8bc34a"  , }}>
                                <CheckIcon />
                            </IconButton>
                            <IconButton className='iconButton' aria-label="Edit" onClick={handleUpdateClick}
                            style={{border: "3px solid #1769aa" , background:"#fff" , color:"#1769aa"}}>
                                <EditIcon />
                            </IconButton>
                            <IconButton className='iconButton' aria-label="Delete" onClick={handleDeleteClick}
                            style={{border: "3px solid #b23c17" , background:"#fff" , color:"#b23c17"}}>
                                <DeleteIcon />
                            </IconButton>
                            
                        </Grid>
                    </Grid>
                    
                </CardContent>
            </Card>
        </>
    )
}