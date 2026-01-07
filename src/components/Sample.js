import { useEffect,useState } from 'react';


function Sample() {
    // syntax
useEffect(() => {
    // code to run as sideeffect

    return() =>{
        //clean up function or code (optional)
    };
}, []
);



  return (
    <div>Sample</div>
  );
}


export default Sample