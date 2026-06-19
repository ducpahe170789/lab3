import {useState,useEffect} from "react";


export default function StudentForm({
addStudent,
edit,
updateStudent
}){


const [student,setStudent]=useState({

name:"",
age:"",
major:""

});



useEffect(()=>{

if(edit){

setStudent(edit);

}

},[edit])




function change(e){

setStudent({

...student,

[e.target.name]:e.target.value

});

}





function submit(e){

e.preventDefault();



if(edit){


updateStudent({

...student,

age:Number(student.age)

});


}

else{


addStudent({

...student,

id:Date.now(),

age:Number(student.age)

});


}



setStudent({

name:"",
age:"",
major:""

});


}





return (

<form onSubmit={submit}>


<input

name="name"

placeholder="Name"

value={student.name}

onChange={change}

/>




<input

name="age"

placeholder="Age"

value={student.age}

onChange={change}

/>





<select

name="major"

value={student.major}

onChange={change}

>


<option>Select Major</option>

<option>
Information Technology
</option>

<option>
Business Administration
</option>

<option>
Marketing
</option>

<option>
Software Engineering
</option>


</select>




<button>

{
edit ? "Update Student" : "Add Student"
}

</button>


</form>

)

}