import { useContext } from "react";
import TodoContext from "../Context/TodoContext";

function SearchBox(){
    const {
        search,
        setSearch,
    } = useContext(TodoContext)

    return(

        <input type="text" placeholder="Search" value={search} onChange={(e)=>setSearch(e.target.value)} style={{
            padding:"10px", width:"300px", marginBottom:"20px"
        }}>
        
        </input>
    )
}

export default SearchBox