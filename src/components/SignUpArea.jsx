import { useState } from 'react'
import { supabase } from '../lib/supabaseClient';

import Message from './Message'

function SignUpArea({ users, setUsers, signUpIsVisible }) {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [msgIsVisible, setMsgIsVisible] = useState(false);
    const [msgText, setMsgText] = useState("");

    async function addUser() {
        if (!email) {
            setMsgText("Please enter your email.");
            setMsgIsVisible(true);
            return;
        }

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

        if (password.length < 8) {
            setMsgText("Password must be 8 characters or more.");
            setMsgIsVisible(true);
            return;
        }

        const foundUser = users.find(
            user => user.email == email
        );

        if (foundUser) {
            setMsgText("A user already exsists with this email.");
            setMsgIsVisible(true);
            return;
        }

        const { data, error } = await supabase
            .from("users")
            .insert({
                username: username,
                password: password,
                email: email,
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
            setUsers([...users, updatedRow]);
            setMsgText("User added successfully.");
            setMsgIsVisible(true);
        }
    }

    return (
        <div id="signUpArea" className={signUpIsVisible ? "visible" : "hidden"}>
            <h2>Sign Up</h2>

            <label htmlFor="emailInput">Email:</label><br />
            <input
                type="text"
                name="emailInput"
                id="emailInput"
                onChange={(event) => setEmail(event.target.value)}
            /><br />

            <label htmlFor="signUpUsernameInput">Username:</label><br />
            <input
                type="text"
                name="signUpUsernameInput"
                id="signUpUsernameInput"
                onChange={(event) => setUsername(event.target.value)}
            /><br />

            <label htmlFor="signUpPasswordInput">Password:</label><br />
            <input
                type="password"
                name="signUpPasswordInput"
                id="signUpPasswordInput"
                onChange={(event) => setPassword(event.target.value)}
            /><br />

            <button
                className='btn'
                onClick={addUser}
            >Sign Up</button>

            <Message
                text={msgText}
                msgIsVisible={msgIsVisible}
                setMsgIsVisible={setMsgIsVisible}
            />
        </div>
    )
}

export default SignUpArea
