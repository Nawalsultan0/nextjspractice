type profileFromName ={
    params: Promise <{name: string }>;
}

import React from 'react'

const profilename = async({params}:profileFromName) => {
    
      const searchParams = await params;
       const userName = searchParams.name;
       
  
   const User =
    [
  {
    "id": 1,
    "name": "Nawal",
    "email": "nawal@example.com",
    "age": 23,
    "role": "developer",
    "skills": ["JavaScript", "React", "Node.js"],
    "isActive": true
  },
  {
    "id": 2,
    "name": "Ali",
    "email": "ali@example.com",
    "age": 25,
    "role": "designer",
    "skills": ["Figma", "CSS", "HTML"],
    "isActive": true
  },
  {
    "id": 3,
    "name": "Sara",
    "email": "sara@example.com",
    "age": 22,
    "role": "developer",
    "skills": ["Python", "Django", "SQL"],
    "isActive": false
  },
  {
    "id": 4,
    "name": "Hamza",
    "email": "hamza@example.com",
    "age": 27,
    "role": "manager",
    "skills": ["Leadership", "Communication"],
    "isActive": true
  }
];
 

  
  
   const user = User.find(users=> users.name.toLocaleLowerCase() === userName.toLocaleLowerCase() )
    
   if(!user){ 
    return(
    <div>
        <h1>User doesnot exist</h1>
    </div>
   )
}


    return (
    <div>
        <h1>User Name: {user.name}</h1>
        <h6>User Email: {user.email}</h6>

    </div>
  )
}

export default profilename;