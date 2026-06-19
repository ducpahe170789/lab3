import {
useReducer,
useState,
useEffect,
useCallback,
useContext,
useMemo
} from "react";


import reducer,{
initialState
} from "./reducer/studentReducer";


import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Search from "./components/Search";


import ThemeContext from "./context/themeContext";



function App(){


const {dark,setDark}=useContext(ThemeContext);



const [students,dispatch]=useReducer(

reducer,

JSON.parse(
localStorage.getItem("students")
)||initialState

);



const [search,setSearch]=useState("");

const [major,setMajor]=useState(
"All Majors"
);


const [edit,setEdit]=useState(null);





useEffect(()=>{


localStorage.setItem(

"students",

JSON.stringify(students)

)


},[students]);





const totalStudents = useMemo(()=>{

return students.length;

},[students]);





const addStudent = useCallback((student)=>{


dispatch({

type:"ADD",

payload:student

});


},[]);





const deleteStudent = useCallback((id)=>{


dispatch({

type:"DELETE",

payload:id

});


},[]);





const editStudent = useCallback((student)=>{


setEdit(student);


},[]);





const updateStudent = useCallback((student)=>{


dispatch({

type:"UPDATE",

payload:student

});


setEdit(null);


},[]);






return (

<div className={dark?"dark":""}>


<h1>
Student Management
</h1>




<button

onClick={()=>setDark(!dark)}

>

{
dark?"Light Mode":"Dark Mode"
}

</button>





<StudentForm

addStudent={addStudent}

edit={edit}

updateStudent={updateStudent}

/>





<Search

search={search}

setSearch={setSearch}

major={major}

setMajor={setMajor}

/>






<StudentList


students={students}


deleteStudent={deleteStudent}


editStudent={editStudent}


search={search}


major={major}


/>





<h2>

Total Students: {totalStudents}

</h2>




</div>

)


}


export default App;