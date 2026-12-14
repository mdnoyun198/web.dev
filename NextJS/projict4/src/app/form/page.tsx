// 'use client'

// import { useRef } from 'react'

// export default function FormPage() {

//   const isSubmitting = useRef(false)

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault()

//     if (isSubmitting.current) {
//       console.log('ক্লিক ব্লক করা হয়েছে! আগের রিকোয়েস্ট শেষ হতে দিন।')
//       return
//     }

//     isSubmitting.current = true
//     console.log('API রিকোয়েস্ট পাঠানো হচ্ছে...')

//     await fetch('https://jsonplaceholder.typicode.com/posts', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name: 'Md Noyun' }),
//     })

//     console.log('API রিকোয়েস্ট সফলভাবে শেষ হয়েছে!')

//     isSubmitting.current = false
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="mx-auto mt-20 flex h-64 w-64 flex-col justify-center gap-3 rounded-xl border border-neutral-300 dark:border-neutral-800 p-4 shadow-lg"
//     >
//       <input
//         type="text"
//         placeholder="Enter name"
//         required
//         className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 p-2 text-sm focus:outline-none dark:bg-neutral-900"
//       />

//       <button
//         type="submit"
//         className="w-full rounded-md bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition-all cursor-pointer"
//       >
//         Submit
//       </button>
//     </form>
//   )
// }















'use client'

import { useRef } from 'react'

export default function ButtonRefExample() {
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleClick = () => {
    // সরাসরি আসল HTML Element কে ডাইরেক্ট অ্যাক্সেস করা হচ্ছে
    if (btnRef.current) {
      btnRef.current.disabled = true // বাটন ডিজেবল
      btnRef.current.innerText = 'ক্লিক করা হয়েছে!' // টেক্সট পরিবর্তন
      btnRef.current.style.backgroundColor = 'gray' // কালার পরিবর্তন
    }
  }

  return (
    <div className="p-10 text-center">
      <button
        ref={btnRef} // এখানে কানেক্ট করা হলো
        onClick={handleClick}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        এখানে ক্লিক করুন
      </button>
    </div>
  )
}