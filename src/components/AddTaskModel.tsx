import {

useState

}

from "react"

import {

v4

}

from "uuid"

type Props={

close:()=>void

dispatch:any

}

function AddTaskModal({

close,

dispatch

}:Props){

const [

title,

setTitle

]

=

useState("")

const [

description,

setDescription

]

=

useState("")

const submit=()=>{

if(

!title.trim()

||

!description.trim()

){

alert(
"Fill all fields"
)

return

}

dispatch({

type:
"ADD_TASK",

payload:{

id:v4(),

title,

description,

column:"todo",

createdAt:
Date.now()

}

})

close()

}

return(

<div
className="
fixed
inset-0
bg-black/40
flex
justify-center
items-center
z-50
"
>

<div
className="
bg-white
w-[450px]
rounded-2xl
p-8
shadow-xl
"
>

<h2
className="
text-2xl
font-bold
mb-5
text-[#3a3f7a]
"
>

Create Task

</h2>

<input

placeholder=
"Title"

value={title}

onChange={(e)=>

setTitle(
e.target.value
)

}

className="
border
border-gray-300
w-full
mb-4
p-3
rounded-lg
focus:outline-none
focus:ring-2
focus:ring-[#6f7ae3]
"

/>

<textarea

placeholder=
"Description"

value={description}

onChange={(e)=>

setDescription(
e.target.value
)

}

className="
border
border-gray-300
w-full
h-40
p-3
rounded-lg
focus:outline-none
focus:ring-2
focus:ring-[#6f7ae3]
"

/>

<div
className="
flex
justify-end
gap-3
mt-2
"
>

<button

onClick={close}

className="
px-4
py-2
rounded-lg
text-gray-600
hover:bg-gray-100
"

>

Cancel

</button>

<button

onClick={submit}

className="
bg-[#6f7ae3]
text-white
px-5
py-2
rounded-lg
font-semibold
hover:brightness-95
"

>

Create

</button>

</div>

</div>

</div>

)

}

export default AddTaskModal
