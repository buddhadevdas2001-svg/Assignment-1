import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(100);

  function toggleLike() {
    setLiked(prevLiked =>{
      const nextLiked = !prevLiked;
    setLikes(prevLikes => prevLikes + (nextLiked ? 1 : - 1));
    return nextLiked;
    })

  }

  return (
    <button className={`like-btn ${liked ? "liked" : ""}`} onClick={toggleLike}>
      {liked ? " Unliked" : " Like"} ({likes})
    </button>
  );
}
