import React from 'react'

function LoginPage({ setIsLoggedIn }: { setIsLoggedIn: () => void }) {

    const handleLogout = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsLoggedIn(true);
    }

  return (
    <form className='form'>
        <div className="form-control">
            <input type="text" placeholder='Username' className='form-control=element' />
            <input type="password" placeholder='Password' className='form-control=element' />
        </div>
        <div className="form-control">
            <button onClick={handleLogout} className="btn">Login</button>
        </div>
    </form>
  )
}

export default LoginPage
