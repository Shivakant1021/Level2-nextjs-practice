import React from 'react'

const DynamicProfile = () => {
    let username = "Shiva";
    // username = undefined;
    if(username === undefined){
        username = "Guest";
    }
  return (
    <div>
        <p>Dynamic Profile Page</p>
        <p>username is: {username}</p>
    </div>
  )
}

export default DynamicProfile