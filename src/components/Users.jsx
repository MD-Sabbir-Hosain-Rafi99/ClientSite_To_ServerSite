import React, { use, useState } from 'react'

const Users = ({usersPromise}) => {

    
    const initialUsers = use(usersPromise);
    // console.log(initialUsers);
    const [users, setUsers] = useState(initialUsers);


    const handleAddUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        // console.log({name, email})
        const newUser = {name, email};

        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'content-type' : 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        .then(res => res.json())
        .then(data => {
            const newUsers = [...users, data];
            setUsers(newUsers);
            console.log('After Post', data);
        });
    }

  return (
    <div>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" placeholder='Name'/>
        <br />
        <input type="email" name="email" placeholder='@email' />
        <br />
        <button>Add Users</button>
      </form>
      <div className="">
        {
            initialUsers.map(user => <p key={user.id}> {user.name} Email : {user.email}</p>)
        }
      </div>
    </div>
  )
}

export default Users
