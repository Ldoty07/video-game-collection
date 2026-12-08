import { useState } from 'react'

import Message from './Message'

function LoginArea({ users, setIsLoggedIn, setUserID, setUserName, loginIsVisible, setLoginIsVisible }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [msgIsVisible, setMsgIsVisible] = useState(false);
    const [msgText, setMsgText] = useState("");

    async function login() {
        if (!username) {
            setMsgText("Please enter your username.");
            setMsgIsVisible(true);
            return;
        }

        if (!password) {
            setMsgText("Please enter your password.");
            setMsgIsVisible(true);
            return;
        }

        const user = users.find(
            user => user.password == password && user.username == username
        );

        if (user) {
            setMsgText("Logged in successfully.");
            setMsgIsVisible(true);
            setIsLoggedIn(true);
            setUserID(user.user_id);
            setUserName(user.username);
            setLoginIsVisible(false);
        }

        if (!user) {
            setMsgText("Incorrect username or password. Please try again.");
            setMsgIsVisible(true);
        }
    }

    return (
        <div id="loginArea" className={loginIsVisible ? "visible" : "hidden"}>
            <h2>Login</h2>

            <label htmlFor="loginUsernameInput">Username:</label><br />
            <input
                type="text"
                name="loginUsernameInput"
                id="loginUsernameInput"
                onChange={(event) => setUsername(event.target.value)}
            /><br />

            <label htmlFor="loginPasswordInput">Password:</label><br />
            <input
                type='password'
                name="loginPasswordInput"
                id="loginPasswordInput"
                onChange={(event) => setPassword(event.target.value)}
            /><br />

            <button
                className='btn'
                onClick={login}
            >Login</button>

            <Message
                text={msgText}
                msgIsVisible={msgIsVisible}
                setMsgIsVisible={setMsgIsVisible}
            />
        </div>
    )
}

export default LoginArea
