import React from 'react'
import { userAccount, products } from '../database';

function Dashboard() {

  return (
    <div>
      <div className="border w-fit m-auto mt-32 rounded-2xl contain-content">
        <div className="flex">
          <img
            className="avatar"
            src={userAccount[0].imageUrl}
            alt={"Photo of " + userAccount[0].name}
            style={{
              width: userAccount[0].imageSize,
              height: userAccount[0].imageSize,
            }}
          />
          <div className="p-4">
            <h1 className="font-bold text-2xl">{userAccount[0].name}</h1>
            {!userAccount[0].hasStudentPaidFees && (
              <div>You are yet to pay your school fees.</div>
            )}
          </div>
        </div>
      </div>
      {/* create a list of product */}
      <div className="p-4 w-lvh m-auto">
        <h2 className="font-bold text-xl mb-4">Products</h2>
        <ul className='flex gap-4 w-fit'>
          {
            products.map(product => { 
              return (
                <li key={product.id} className="rounded-lg contain-content shadow-2xl p-2 flex flex-col justify-between">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className='flex flex-col gap-2'>
                      <h3 className="font-bold">{product.title}</h3>
                      <p className='flex flex-1'>{product.description.substring(0, 50)}...</p>
                  </div>
                  <div className="p-1 rounded-lg cursor-pointer bg-black text-white font-500 text-center">
                        Read more
                  </div>
                </li>
              );
            })
          }
        </ul>
      </div>
    </div>
  );
}

export default Dashboard

