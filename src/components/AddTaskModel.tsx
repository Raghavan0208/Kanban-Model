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
"
>

<div
className="
bg-white
w-[450px]
rounded-xl
p-8
"
>

<h2
className="
text-2xl
mb-5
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
w-full
mb-4
p-3
rounded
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
w-full
h-40
p-3
rounded
"

/>

<div
className="
flex
justify-end
gap-3
"
>

<button

onClick={close}

>

Cancel

</button>

<button

onClick={submit}

className="
bg-black
text-white
px-5
py-2
rounded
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