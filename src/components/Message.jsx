function Message({ text, msgIsVisible, setMsgIsVisible }) {
    return (
        <div className={msgIsVisible ? "visible" : "hidden"}>
            <div className="msgContainer">
                <p>{text}</p>
                <button
                    className="closeBtn"
                    onClick={() => setMsgIsVisible(false)}
                >X</button>
            </div>
        </div>
    )
}

export default Message
