import { useState } from "react"
import { supabase } from "../lib/supabaseClient";

import Message from "./Message";

function AddGame({ games, gameID, setGames, setEditIsVisible, isLoggedIn }) {
    const [newGameName, setNewGameName] = useState("");
    const [newGameGenre, setNewGameGenre] = useState("");
    const [newGameDescription, setNewGameDescription] = useState("");
    const [msgIsVisible, setMsgIsVisible] = useState(false);
    const [msgText, setMsgText] = useState("");

    async function addGame() {
        if (!gameID) {
            if (!isLoggedIn) {
                setMsgText("You must be logged in to add a game.");
                setMsgIsVisible(true);
                return;
            }
        }

        if (gameID) {
            if (!isLoggedIn) {
                setMsgText("You must be logged in to edit a game.");
                setMsgIsVisible(true);
                return;
            }
        }
        
        if (!newGameName) {
            setMsgText("Please enter a vaild name.");
            setMsgIsVisible(true);
            return;
        }

        if (!newGameGenre) {
            setMsgText("Please enter a vaild genre.");
            setMsgIsVisible(true);
            return;
        }

        if (!newGameDescription) {
            setMsgText("Please enter a vaild description.");
            setMsgIsVisible(true);
            return;
        }

        if (!gameID) {
            const existingGame = games.find(
                game => game.game_name == newGameName
            );

            if (existingGame) {
                setMsgText(`${newGameName} already exsists.`)
                setMsgIsVisible(true);
                return;
            }

            const { data, error } = await supabase
                .from("games")
                .insert({
                    game_name: newGameName,
                    game_genre: newGameGenre,
                    game_description: newGameDescription,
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
                setGames([...games, updatedRow]);
                setMsgText("Game added successfully.");
                setMsgIsVisible(true);
            }
        } else {
            const { data, error } = await supabase
                .from("games")
                .upsert({
                    game_id: gameID,
                    game_name: newGameName,
                    game_genre: newGameGenre,
                    game_description: newGameDescription,
                }, {onConflict: "game_id"})
                .select();

            if (error) {
                console.error(error);
                setMsgText(`The database returned an error: ${error}`);
                setMsgIsVisible(true);
                return;
            }

            if (data) {
                const updatedRow = data[0];
                setGames((games) =>
                    games.map((game) => (game.game_id === updatedRow.game_id ? updatedRow : game))
                );
                setMsgText("Game updated successfully.");
                setMsgIsVisible(true);
                setEditIsVisible(false);
            }
        }
    }

    return (
        <div className="addGame">
            <label htmlFor="gameName">Name:</label><br />
            <input
                type="text"
                id="gameName"
                name="gameName"
                onChange={(event) => setNewGameName(event.target.value)}
            /><br />

            <label htmlFor="gameGenre">Genre:</label><br />
            <input
                type="text"
                id="gameGenre"
                name="gameGenre"
                onChange={(event) => setNewGameGenre(event.target.value)}
            /><br />

            <label htmlFor="gameDescription">Description:</label><br />
            <textarea
                id="gameDescription"
                name="gameDescription"
                onChange={(event) => setNewGameDescription(event.target.value)}
            /><br />

            <button
                className="btn"
                onClick={addGame}
            >Submit</button>

            <Message
                text={msgText}
                msgIsVisible={msgIsVisible}
                setMsgIsVisible={setMsgIsVisible}
            />
        </div>
    )
}

export default AddGame
