// import React from 'react'
// import { FaStar } from "react-icons/fa6";

// const [star,setstar]=usestate(0);

// const handleOver=(i)=>{
//   setstar(i+1);
// }

// const [fb,setfb]=usestate

// const handleChange=(e)=>{
//   const({star,handle})=e.target;
// }

// const App = () => {
//   return (
//     <div>
//       <form action="" method='post'>
//         <div>
//         {
//           <div>
//             [...array(5).map]=>{
//               return(
//                  <FaStar color='gold' handleOver={handleOverIndex} /> 
//               )
//             }
//           </div>
//         }
//         </div>
//       </form>
//     </div>
//   )
// }

// export default App 

import React, { useState } from 'react'
import { FaStar } from "react-icons/fa6";

const App = () => {

  const [star, setStar] = useState(0);
  const [fb, setFb] = useState("");

  const handleOver = (index) => {
    setStar(index + 1);
  };

  const handleChange = (e) => {
    setFb(e.target.value);
  };

  return (
    <div>
      <form>
        <div>
          {[...Array(5)].map((_, index) => (
            <FaStar
              key={index}
              size={30}
              color={index < star ? "gold" : "gray"}
              onMouseOver={() => handleOver(index)}
            />
          ))}
        </div>

        <br />

        <input
          type="text"
          placeholder="Feedback"
          value={fb}
          onChange={handleChange}
        />
      </form>
    </div>
  );
};

export default App;
