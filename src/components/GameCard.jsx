import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

import AddGame from "./AddGame";
import Message from "./Message";

function GameCard({ ID, name, genre, description, games, setGames, setSelectedGameID, isLoggedIn }) {
    const [editIsVisible, setEditIsVisible] = useState(false);
    const [deleteIsVisible, setDeleteIsVisible] = useState(false);
    const [msgIsVisible, setMsgIsVisible] = useState(false);
    const [msgText, setMsgText] = useState("");

    async function deleteGame() {
        if (!isLoggedIn) {
            setMsgText("You must be logged in to delete a game.");
            setMsgIsVisible(true);
            setDeleteIsVisible(false);
            setEditIsVisible(false);
            return;
        }

        const { data, error } = await supabase
            .from("games")
            .delete()
            .eq("game_id", ID)
            .select();

        if (error) {
            console.error(error);
            setMsgText(`The database returned an error: ${error}`);
            setMsgIsVisible(true);
            return;
        }

        if (data) {
            setGames(games.filter(game => game.game_id != data[0].game_id));
            setSelectedGameID(0);
        }
    }

    return (
        <div className="gameCard" onClick={() => setSelectedGameID(ID)}>
            <h3>{name}</h3>
            <p>Genre: {genre}</p>
            <p>{description}</p>

            <div className="gameEditBtns">
                <button
                    className="btn"
                    onClick={() => setEditIsVisible(true)}
                >Edit</button>

                <button
                    className="btn"
                    onClick={() => setDeleteIsVisible(true)}
                >Delete</button>
            </div>

            <Message
                text={msgText}
                msgIsVisible={msgIsVisible}
                setMsgIsVisible={setMsgIsVisible}
            />

            <div className={editIsVisible ? "visible" : "hidden"}>
                <AddGame
                    games={games}
                    gameID={ID}
                    setGames={setGames}
                    setEditIsVisible={setEditIsVisible}
                    isLoggedIn={isLoggedIn}
                />
            </div>

            <div className={deleteIsVisible ? "visible" : "hidden"}>
                <p>Are you sure you want to delete {name}?</p>
                <button
                    className="btn"
                    onClick={() => deleteGame()}
                >Yes</button>
                <button
                    className="btn"
                    onClick={() => setDeleteIsVisible(false)}
                >No</button>
            </div>
        </div>
    )
}

export default GameCard
