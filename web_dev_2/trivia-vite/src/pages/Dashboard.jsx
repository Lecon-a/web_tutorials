import React from 'react'
import { userAccount } from '../database';

function Dashboard() {

  return (
    <>
      <h1>{userAccount.name}</h1>
      <img
        className="avatar"
        src={userAccount.imageUrl}
        alt={'Photo of ' + userAccount.name}
        style={{
          width: userAccount.imageSize,
          height: userAccount.imageSize
        }}
      />
    </>
  );
}

export default Dashboard

