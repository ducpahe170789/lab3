export default function Search({
search,
setSearch,
major,
setMajor
}){


return (

<div className="search-box">


<input

placeholder="Search name"

value={search}

onChange={
e=>setSearch(e.target.value)
}

/>



<select

value={major}

onChange={
e=>setMajor(e.target.value)
}

>


<option>
All Majors
</option>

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


</div>


)

}