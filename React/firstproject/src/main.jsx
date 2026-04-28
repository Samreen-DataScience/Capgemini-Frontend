import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Samreen from './Samreen'
import Function from './Function'
import Family from './Family'
import Classroom from './Classroom'
import Expressions from './Expressions'

// createRoot(document.getElementById('root')).render(
//         React.createElement("div",null,
//         React.createElement("p",null,"Good morning"),
//         React.createElement("h2",null,"Good afternoon"),
//         React.createElement("h1",null,"Good evening")))
// createRoot(document.getElementById('root')).render(
//     <div>
//         <p>Good morning</p>
//         <h2>Good afternoon</h2>
//         <h1>Good evening</h1>
//     </div>
// )
createRoot(document.getElementById('root')).render(
    // <App/>
    // <Samreen></Samreen>
    // <Function/>
    // <Family></Family>
    // <Classroom></Classroom>
    <Expressions/>
)