function ReviewCard({ text, userID, users }) {
    const user = users.find(
        user => user.user_id == userID
    );

    return (
        <div className="reviewCard">
            <p className="username">{user.username}</p>
            <p>{text}</p>
        </div>
    )
}

export default ReviewCard
