import { useState } from "react";
// import { data } from "../data/db";
import CardProfile from "./CardProfile";

const ListCardsProlfile = ({ users, updateLike }) => {
  // const [users, setUsers] = useState(data);

  // const updateLike = (id) => {
  //   const update = users.map((user) =>
  //     user.id === id ? { ...user, like: !user.like } : user
  //   );
  //   setUsers([...update]);
  // };

  return (
    <div>
      {users.map((perfil) => (
        <CardProfile
          user={perfil}
          key={perfil.id}
          changeLike={() => updateLike(perfil.id)}
        />
      ))}
    </div>
  );
};

export default ListCardsProlfile;
