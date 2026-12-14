// 'use client'

// import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
// import { useState, useEffect, useRef } from "react";


// function page() {

//   const [couent, setCouent] = useState(0)

//   let a = useRef(0)

//   useEffect(() => {

//     console.log('reRender')

//   })

//   useEffect(() => {

//     console.log('reRender')

//   })


//   const [open, setOpen] = useState(false)

//   useEffect(() => {
//     const handleOutSide = () => setOpen(false);
//     document.addEventListener('click', handleOutSide);
//     return () => document.removeEventListener('click', handleOutSide);


//   }, [])

//   return (
//     <div className="h-100 flex flex-col gap-4 justify-center items-center border relative">



//       <h1>{couent}</h1>
//       <button
//         className="border p-5"
//         onClick={() => setCouent(couent + 1)}
//       >Click</button>

//       <h1>{a.current}</h1>
//       <button
//         className="border p-5"
//         onClick={() => a.current = a.current + 1}
//       >Click</button>






//       <button onClick={(e) => {

//         e.stopPropagation()

//         setOpen(prev => !prev)
//       }

//       }>more</button>

//       {open &&

//         <ul className="w-50 absolute">
//           <li>options1</li>
//           <li>options2</li>
//           <li>options3</li>
//           <li>options4</li>
//         </ul>

//       }





//     </div>
//   )
// }

// export default page


'use client'

import { useState, useEffect, useRef } from "react";

export default function Page() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      // যদি মেনুর বাইরে ক্লিক হয়, তবে বন্ধ হবে
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  return (
    <div className="h-screen flex flex-col gap-4 justify-center items-center">
      <h1>সিলেক্ট করা হয়েছে: {selected || "কিছুই না"}</h1>

      {/* পুরো ড্রপডাউন এরিয়াকে ref দিয়ে আটকে রাখা হলো */}
      <div className="relative" ref={menuRef}>
        <button 
          className="border p-2"
          onClick={() => setOpen(!open)}
        >
          More
        </button>

        {open && (
          <ul className="absolute border mt-1">
            <li className="p-2 cursor-pointer " onClick={() => { setSelected("Option 1"); setOpen(false); }}>Option 1</li>
            <li className="p-2 cursor-pointer " onClick={() => { setSelected("Option 2"); setOpen(false); }}>Option 2</li>
          </ul>
        )}
      </div>
    </div>
  );
}