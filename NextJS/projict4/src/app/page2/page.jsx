'use client'
import { useRef } from "react";

function page() {

    const ref = useRef(true)




    return (

        <div>


            {ref &&

                <div>hello</div>
            }


            <button onClick={() => ref.current = true}>
                click
            </button>





        </div>



    )
}

export default page
