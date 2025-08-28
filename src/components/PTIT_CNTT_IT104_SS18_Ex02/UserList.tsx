import React, { useMemo } from 'react';

type User = {
  id: number;
  name: string;
  age: number;
};

function UserList() {
  const users: User[] = [
    { id: 1, name: 'An', age: 17 },
    { id: 2, name: 'Bình', age: 22 },
    { id: 3, name: 'Chi', age: 30 },
    { id: 4, name: 'Dũng', age: 16 },
    { id: 5, name: 'Hà', age: 25 },
  ];
  let usersOver18 = useMemo(() => {
    return users.filter(user => user.age > 18);
  }, [users]);

  return (
    <div>
      <h2>Danh sách người dùng trên 18 tuổi:</h2>
      <ul>
        {usersOver18.map(user => (
          <li key={user.id}>
            {user.name} ({user.age} tuổi)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
