import React, { useState } from 'react'
import { userAccount } from '../database'

function Login({ setIsLoggedIn }) {

    const [userCredential, setUserCredential] = useState({
        username: "",
        password: ""
    })

    const handleLogin = (e) => {
        e.preventDefault()

        if (userAccount[0].username === userCredential.username
            && userAccount[0].password === userCredential.password) {
                setIsLoggedIn(true);
        } else {
            alert("Credential is invalid")
        }

    }
 
    return (
      <div className="flex-1 flex flex-col gap-5">
        <h1 className="title-page nav p-4 bg-blue-500 text-2xl text-white font-bold">
          Login
        </h1>
        <form className="form flex flex-col w-fit mx-auto gap-2 p-4 rounded-lg shadow-2xl mt-[21%]">
          <div className="form-group flex justify-between">
            <input
              className="form-input py-2 px-3"
              placeholder="Username"
              name='username'
              type='text'
              value={userCredential.username}
              onChange={(e) =>
                  setUserCredential({
                      ...userCredential, username: e.target.value
                })
              }
            />
          </div>
          <div className="form-group flex justify-between">
            <input
              className="form-input py-2 px-3"
              placeholder="Password"
              name='password'
              type='password'
              value={userCredential.password}
              onChange={(e) =>
                  setUserCredential({
                      ...userCredential, password:e.target.value
                }
                )
              }
            />
          </div>
          <button
            className="form-button btn bg-blue-600 text-white font-bold w-fit py-2 px-4 rounded-full mx-auto mt-2 cursor-pointer"
            onClick={handleLogin}
          >
            Login
          </button>
        </form>
      </div>
    );
}

export default Login
