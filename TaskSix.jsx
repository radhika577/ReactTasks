import React, { useState } from 'react'
import './TaskSix.css'

export default function TaskSix(props) {
    let [isLiked,setLiked]=useState(false)
    let [likes,setLikes]=useState(0)
    let handleLike=()=>{
        if (isLiked){
            setLikes(likes-1)
            setLiked(false)
        }else{
            setLikes(likes+1)
            setLiked(true)
            
        }
    }
  return (
    <div className="post-card">
      <div className='post-head'>
      <img src={props.profileImg} alt="profile"/>
       <h3>{props.username}</h3>
      </div>
      <img className='post-img' src={props.postImg} alt="post"/>
      <div className='post-content'>
        <div className='like-sec'>
            <span onClick={handleLike} className='heart'>
                {isLiked ? "❤️" : "🤍"}
            </span>
         <span>{likes} {likes ===1 ? "Like" : "Likes"}</span>
        </div>
       <p><b>Caption:</b>{props.caption}</p>
      </div>
    </div>
  )
}
