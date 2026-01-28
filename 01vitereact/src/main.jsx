// 1. A Bundler (like Vite) uses a Transpiler (like Babel) to parse this JSX.
// 2. Babel converts the JSX into an object using a method called React.createElement.


import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

//Customised function send directly from same file rather than importing
function MyApp(){
    return (
        <div>
            <h1>Custom App !</h1>
        </div>
    )
}

// // Custom object  randomly created by me -> wont be accepted 
// const reactElement={
//     type:'a',
//     props:{
//         href:'https://google.com',
//         target:'_blank'
//     },
//     children:'Click me to visit google'
// }


// direct execution of html so syntax will always be good and acceptable
const anotherElement = (
    <a href='htps://google.com' target='_blank'>Visit Google</a>
)

//injecting a variable in the script
const anotherUser="Chai aur code"
//Element created stricly according to react norms -> will be accepted
const reactElement=React.createElement(
    'a',
    {
        href:'https://google.com',
        target:'_blank'
    },
    'click me to visit google ',
    anotherUser
)

createRoot(document.getElementById('root')).render(
    // <App/>
    // <MyApp />     //This function is taken as input and snverted in to react object
    //MyApp()   `   // This may also work -> not advisable
    //reactElement   //This wont work as the converter expects a function as an input not an object
                        // and maybe the syntax of the renderer for an element acceptance isnt the same as the created  element

    // anotherElement   //This will work as object with (Direct html) correct syntax

    reactElement     //This willl work as object created acccording to react norms

)
