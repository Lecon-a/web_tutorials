import React from 'react'
import { userAccount } from '../database';

function Dashboard() {

  return (
    <div className="border w-fit m-auto mt-32 rounded-2xl contain-content">
      <div className="flex">
        <img
            className="avatar"
            src={userAccount[0].imageUrl}
            alt={'Photo of ' + userAccount[0].name}
            style={{
              width: userAccount[0].imageSize,
              height: userAccount[0].imageSize
            }}
            />
        <div className="p-4">
            <h1 className="font-bold text-2xl">{userAccount[0].name}</h1>
            {!userAccount[0].hasStudentPaidFees && <div>You are yet to pay your school fees.</div> }
          </div>
      </div>
    </div>
  );
}

export default Dashboard

