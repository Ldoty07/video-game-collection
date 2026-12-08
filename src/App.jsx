import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'

import './App.css'

import Message from './components/Message';
import Header from './components/Header';
import LoginArea from './components/LoginArea';
import SignUpArea from './components/SignUpArea';
import GameCard from './components/GameCard';
import AddGame from './components/AddGame';
import ReviewDashboard from './components/ReviewDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginIsVisible, setLoginIsVisible] = useState(false);
  const [signUpIsVisible, setSignUpIsVisible] = useState(false);
  const [userID, setUserID] = useState(0);
  const [userName, setUserName] = useState("");
  const [games, setGames] = useState([]);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [msgIsVisible, setMsgIsVisible] = useState(false);
  const [msgText, setMsgText] = useState("");
  const [selectedGameID, setSelectedGameID] = useState(0);
  const [gameSearchName, setGameSearchName] = useState("");

  useEffect(() => {
    getGames();
    getUsers();
    getReviews();
  }, [])

  async function getGames() {
    const { data, error } = await supabase.from('games').select();

    if (error) {
      console.error(error);
      setMsgText(`The database returned an error: ${error}`);
      setMsgIsVisible(true);
      return;
    }

    setGames(data);
  }

  async function getUsers() {
    const { data, error } = await supabase.from('users').select();

    if (error) {
      console.error(error);
      setMsgText(`The database returned an error: ${error}`);
      setMsgIsVisible(true);
      return;
    }

    setUsers(data);
  }

  async function getReviews() {
    const { data, error } = await supabase.from('reviews').select();

    if (error) {
      console.error(error);
      setMsgText(`The database returned an error: ${error}`);
      setMsgIsVisible(true);
      return;
    }

    setReviews(data);
  }

  function login() {
    setLoginIsVisible(true);
    setSignUpIsVisible(false);
  }

  function signUp() {
    setSignUpIsVisible(true);
    setLoginIsVisible(false);
  }

  function logOut() {
    setIsLoggedIn(false);
    setUserID(0);
    setUserName("");
    setMsgText("Logged out successfully.");
    setMsgIsVisible(true);
  }

  const filteredGames = games.filter(
    game => game.game_name.toLowerCase().includes(gameSearchName.toLowerCase())
  );

  return (
    <main id="container">
      <Header />

      <div id="searchArea">
        <input
          type="text"
          name="searchInput"
          id="searchInput"
          placeholder="Search"
          onChange={(event) => setGameSearchName(event.target.value)}
        />

        <div id='authBtns'>
          <button
            className='btn'
            disabled={isLoggedIn ? true : false}
            onClick={() => login()}
          >{isLoggedIn ? `Logged in as: ${userName}` : "Log In"}</button>

          <button
            className='btn'
            disabled={isLoggedIn ? true : false}
            onClick={() => signUp()}
          >Sign Up</button>

          <button
            id='logOutBtn'
            className={isLoggedIn ? "visible" : "hidden"}
            onClick={() => logOut()}
          >Log Out</button>
        </div>
      </div>

      <LoginArea
        users={users}
        setIsLoggedIn={setIsLoggedIn}
        setUserID={setUserID}
        setUserName={setUserName}
        loginIsVisible={loginIsVisible}
        setLoginIsVisible={setLoginIsVisible}
      />

      <SignUpArea
        users={users}
        setUsers={setUsers}
        signUpIsVisible={signUpIsVisible}
      />

      <Message
        text={msgText}
        msgIsVisible={msgIsVisible}
        setMsgIsVisible={setMsgIsVisible}
      />

      <h2>Games</h2>
        <div id="gameDashboard">
          {filteredGames.map((game) => (
            <GameCard
              key={game.game_id}
              ID={game.game_id}
              name={game.game_name}
              genre={game.game_genre}
              description={game.game_description}
              games={games}
              setGames={setGames}
              setSelectedGameID={setSelectedGameID}
              isLoggedIn={isLoggedIn}
            />
          ))}
        </div>

      {selectedGameID ? (
        <ReviewDashboard
          reviews={reviews}
          setReviews={setReviews}
          users={users}
          gameID={selectedGameID}
          userID={userID}
          isLoggedIn={isLoggedIn}
        />
      ) : (
        <p>No game selected. Click on a game to see its reviews.</p>
      )}

      <div id="addGameArea">
        <h2>Add a Game</h2>
        <AddGame
          games={games}
          gameID={false}
          setGames={setGames}
          setEditIsVisible={false}
          isLoggedIn={isLoggedIn}
        />
      </div>
    </main>
  )
}

export default App
