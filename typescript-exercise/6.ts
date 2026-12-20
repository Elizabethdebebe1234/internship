import useState from "react";

interface list 
  {id:number, name:string}

let students : list[] =
[{id:1, name: "Abebe"},
 {id:2, name: "Sara"},
 {id:3, name: "Dawit"},
 {id:4, name: "Samuel"}
];

const [search, setSearch] = useState{("")}

return (
   <input type="text"
        value = {search}
        onChange= {(e)=> setSearch{(e.target.value)}}>
);