import React, { useState } from 'react'
import './TaskFive.css'

export default function MyUseStateEx() {
    let [like, setLike] = useState("❤️")
    let handleLike = () => {
        if (like === "❤️") {
            setLike("🤍")
        } else {
            setLike("❤️")
        }
    }
    return (
        <div className="like-page">
            <div className="like-card">
                <h1>React Like Button</h1>
                <p>Every heart tells a story!</p>
                <button className="heart-btn" onClick={handleLike}>{like}</button>
            </div>
        </div>
    )
}