// import React, { useState } from "react";

const CardProfile = ({ user, changeLike }) => {
  // const [like, setLike] = useState(false);
  const { firstName, lastName, avatar, email, like } = user;
  // const user = {
  //   name: "Hedy Lamarr",
  //   imageUrl: "https://i.imgur.com/yXOvdOSs.jpg",
  //   imageSize: 90,
  // };

  const mostrarEmail = () => alert(`Email: ${email}`);
  // const likeYou = () => setLike(!like);

  return (
    <div className="card">
      <img
        onClick={mostrarEmail}
        style={{ borderRadius: "50%" }}
        src={avatar}
        alt={firstName}
      />
      <h3>
        {firstName} {lastName}
      </h3>
      <div>
        {like ? (
          <i
            className="fa fa-heart like"
            aria-hidden="true"
            // onClick={likeYou}
            onClick={() => changeLike(user.id)}
          ></i>
        ) : (
          <i
            className="fa fa-heart-o like"
            aria-hidden="true"
            // onClick={likeYou}
            onClick={() => changeLike(user.id)}
          ></i>
        )}
      </div>
    </div>
  );
};

export default CardProfile;
