import Todo from './Todo'
import { useEffect, useState, useContext} from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
// import CardActions from '@mui/material/CardActions';
// import CardContent from '@mui/material/CardContent';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import TextField from '@mui/material/TextField';
import { TodosContext } from '../context/TodosContext';
import { ToastContext } from '../context/ToastContext';
import { v4 as uuidv4 } from 'uuid';


export default function TodoList(){
    const {todos, setTodos} = useContext(TodosContext)
     const {showHideToast} = useContext(ToastContext)
    const [showeDeletDialog, setshoweDeletDialog] = useState(false);
    const [showeUpdatetDialog, setshoweUpdatetDialog] = useState(false);
    const [dailogTodo,setDailogTodo] = useState(null)
    const [titleInput, setTitleInput] = useState("")
    const [displayedTodosType, setDisplayedTodosType] = useState ("all");

    const copletedTodos = todos?.filter ((t) => {
        return t.isCompleted
    })
    const nonCopletedTodos = todos?.filter ((t) => {
        return !t.isCompleted
    })
    let todosToBeRendered = todos;
    if (displayedTodosType=="completed"){
        todosToBeRendered = copletedTodos
    }else if(displayedTodosType == "non-completed"){
        todosToBeRendered = nonCopletedTodos
    }else{
        todosToBeRendered = todos
    }
   
    
        useEffect (()=>{
            console.log("calling use effect")
            const storageTodos = JSON.parse(localStorage.getItem("todos"));
            setTodos(storageTodos  || [])
    }, [] )
    function handleAddClick (){
        const newTodo =  {
                id:uuidv4(),
                title:titleInput,
                details:"",
                isCompleted:false
            }
        const updatedTodos = [...todos, newTodo]
        setTodos(updatedTodos)
        localStorage.setItem ("todos", JSON.stringify(updatedTodos));
        setTitleInput("");
        showHideToast("تمت الإضافة بنجاح")
    }

    function changeDisplayedType(e){
        setDisplayedTodosType(e.target.value)
    }

//delete
    function handleDeleteClick (todo)  {
        setDailogTodo(todo)
        setshoweDeletDialog(true);
    };
    function handleDeleteClose () {
        setshoweDeletDialog(false);
  };
  function handelDeleteConfirm (){
    const updatedTodos = todos.filter((t)=>{
        // eslint-disable-next-line eqeqeq
        return t.id != dailogTodo.id
    });
    
    setTodos (updatedTodos)
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setshoweDeletDialog(false);
    showHideToast("تمت الحذف بنجاح")
  }
//   update 
    function handleUpdateClick (todo)  {
        setDailogTodo(todo)
        setshoweUpdatetDialog(true);
  } ;
    function handleUpdateClose () {
        setshoweUpdatetDialog(false);
    };
    function handelUpdateConfirm(){
        const updatedTodos = todos.map((t) => {
            // eslint-disable-next-line eqeqeq
            if (t.id == dailogTodo.id){
                return{ ...t , 
                    title : dailogTodo.title , 
                    details : dailogTodo.details} 
            }else {
                return t
            }
        });
        setTodos (updatedTodos)
        setshoweUpdatetDialog (false)
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
        showHideToast("تمت التعديل بنجاح")
    }
  const todojsx= todosToBeRendered?.map((t)=>{
        return( 
            <Todo key= {t.id} todo={t} 
                showeDelet={handleDeleteClick} 
                showeUpdate={handleUpdateClick} 
            />)
    })
    return(
        <>
            {/*Delete dailog */}
                <Dialog
                style={{direction:"rtl"}}
                    open={showeDeletDialog}
                    onClose={handleDeleteClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                    >
                        <DialogTitle id="alert-dialog-title">
                            {"هل أنت متأكد من رغبتك في حذف المهمة؟"}
                        </DialogTitle>
                        <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                                لا يمكنك التراجع عن الحذف بهد إتمامه
                            </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleDeleteClose}>إغلاق</Button>
                            <Button onClick={handelDeleteConfirm} autoFocus>
                                نعم فم بالحذف
                            </Button>
                        </DialogActions>
                </Dialog>
            {/*Delete dailog */}

            {/*update dailog */}
                <Dialog
                style={{direction:"rtl"}}
                    open={showeUpdatetDialog}
                    onClose={handleUpdateClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                    >
                        <DialogTitle id="alert-dialog-title">
                            {"هل أنت متأكد من رغبتك في حذف المهمة؟"}
                        </DialogTitle>
                        <DialogContent>
                            <TextField autoFocus id="name" margin='dense'fullWidth label="عنوان المهمة " variant="standard" 
                            value={dailogTodo?.title} onChange={(e) => {
                                setDailogTodo ({...dailogTodo, title: e.target.value})
                            }}/>
                            <TextField autoFocus id="name" margin='dense'fullWidth label="التفاصيل" variant="standard" 
                            value={dailogTodo?.details} onChange={(e) => {
                                setDailogTodo ({...dailogTodo, details: e.target.value})
                            }}/>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleUpdateClose}>إغلاق</Button>
                            <Button onClick={handelUpdateConfirm} autoFocus>
                                تأكيد
                            </Button>
                        </DialogActions>
                </Dialog>
            {/*update dailog */}
            <Container maxWidth="sm">
                <Card sx={{ minWidth: 275 }} 
                style={{padding:" 0 20px ", maxHeight:"80VH", overflowY:"scroll"}}>
                        <Typography variant="h2"  gutterBottom sx={{ }}>مهامي </Typography>
                        <Divider />
                        <ToggleButtonGroup
                        style={{direction:"ltr" , margin:"30px 0"}}
                        value={displayedTodosType}
                        exclusive
                        onChange={changeDisplayedType}
                        aria-label="text alignment"
                        color='primary'
                        >
                            <ToggleButton value="non-completed">غير منجز</ToggleButton>
                            <ToggleButton value="completed">المنجز</ToggleButton>
                            <ToggleButton value="all" >الكل</ToggleButton>
                        </ToggleButtonGroup>
                        {todojsx}

                        <Grid container spacing={2} style={{margin:"20px  0"}}>
                            <Grid  size={8} style={{textAlign:"right", color:"#FFF"}}>
                                <TextField id="outlined-basic" label="عنوان المهمة " variant="outlined" style={{width:"100%"}}
                                        value={titleInput} onChange={(e) => {
                                            setTitleInput(e.target.value)
                                        }}
                                />
                            </Grid>
                            <Grid size={4} display="flex" justifyContent="space-around" alignItems="center" >
                                <Button className='btnAdd' 
                                style={{width:"100%", height:"100%", background: "primary"}} variant='contained'
                                    onClick={handleAddClick} 
                                    disabled ={titleInput.length == 0}
                                >إضافة</Button>
                            </Grid>
                        </Grid> 
                </Card>
            </Container>
        </>    

    )
}