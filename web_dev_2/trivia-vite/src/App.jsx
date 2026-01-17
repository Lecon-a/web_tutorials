import React, { useState } from 'react'
import Login from './auth/Login'
import Dashboard from './pages/Dashboard'

function App() {

    // useState to manage authentication state
    const [isLoggedIn, setIsLoggedIn] = useState(false) 

    // Conditional rendering based on authentication state
    let content; // Variable to hold the content to be rendered
    
    if (isLoggedIn) {
        content = <Dashboard />
    } else {
        content = <Login setIsLoggedIn={setIsLoggedIn} />
    }

    return (
        <div>
            { content } 
        </div>
    )
}

export default App
