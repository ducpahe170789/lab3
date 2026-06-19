import {useMemo} from "react";


export default function StudentList({

students,
deleteStudent,
editStudent,
search,
major

}){



const result = useMemo(()=>{


return students.filter(s=>

s.name
.toLowerCase()
.includes(search.toLowerCase())


&&


(major==="All Majors" || s.major===major)

)


},[students,search,major]);





return (

<table>


<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Age</th>

<th>Major</th>

<th>Action</th>

</tr>

</thead>




<tbody>


{

result.map(s=>(


<tr key={s.id}>


<td>{s.id}</td>


<td>{s.name}</td>


<td>{s.age}</td>


<td>{s.major}</td>




<td>


<button

onClick={()=>editStudent(s)}

>

Edit

</button>





<button

onClick={()=>deleteStudent(s.id)}

>

Delete

</button>


</td>



</tr>


))


}


</tbody>


</table>


)

}