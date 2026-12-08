import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

import ReviewCard from "./ReviewCard"
import Message from "./Message";

function ReviewDashboard({ reviews, setReviews, users, gameID, userID, isLoggedIn }) {
    const [newReview, setNewReview] = useState("");
    const [msgText, setMsgText] = useState("");
    const [msgIsVisible, setMsgIsVisible] = useState(false);
    
    const filteredReviews = reviews.filter(
        review => review.game_id == gameID
    );

    async function addReview() {
        if (!isLoggedIn) {
            setMsgText("You must be logged in to write a review.");
            setMsgIsVisible(true);
            return;
        }

        if (!newReview) {
            setMsgText("Please enter a valid review.");
            setMsgIsVisible(true);
            return;
        }

        const { data, error } = await supabase
            .from("reviews")
            .insert({
                review_content: newReview,
                user_id: userID,
                game_id: gameID,
            })
            .select();

        if (error) {
            console.error(error);
            setMsgText(`The database returned an error: ${error}`);
            setMsgIsVisible(true);
            return;
        }

        if (data) {
            const updatedRow = data[0];
            setReviews([...reviews, updatedRow]);
            setMsgText("Review added successfully.");
            setMsgIsVisible(true);
        }
    }

    return (
        <div id="reviewDashboard">
            <h2>Reviews</h2>
            {filteredReviews.map((review) => (
                <ReviewCard
                    key={review.review_id}
                    text={review.review_content}
                    userID={review.user_id}
                    users={users}
                />
            ))}

            <div className="reviewInputArea">
                <input
                    type="text"
                    name="reviewInput"
                    id="reviewInput"
                    placeholder="Write a review"
                    onChange={(event) => setNewReview(event.target.value)}
                />
                <button
                    className="btn"
                    onClick={addReview}
                >Submit</button>
            </div>

            <Message
                text={msgText}
                msgIsVisible={msgIsVisible}
                setMsgIsVisible={setMsgIsVisible}
            />
        </div>
    )
}

export default ReviewDashboard
