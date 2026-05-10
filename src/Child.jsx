import React, {memo, useState} from "react";

function Child({hello}){
    console.log("Child  render")
    
    return(

        <>

            <button onClick={hello}>
                Click
            </button>
        </>
    )


}

export default memo(Child)