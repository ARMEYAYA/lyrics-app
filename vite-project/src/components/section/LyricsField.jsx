import './LyricsField.css';

function LyricsField(){
    const lines = [
        [
            { chord: "G", text: "Amazing" },
            { chord: "C", text: "grace" },
            { chord: "D",  text: "how" },
            { chord: "G", text: "sweet" },
            { chord: "C",  text: "sound" },
            { chord: "D", text: "" },
        ],
        [
            { chord: "a", text: "That" },
            { chord: "d",  text: "saved" },
            { chord: "e",  text: "a" },
            { chord: "f", text: "wretch" },
            { chord: "g",  text: "like" },
            { chord: "a",  text: "me" },
            { chord: "",  text: "me" },
        ],
    ];
    return(
        <div>
            <div className="LyricsPreview">
              {lines.map((line, x) => (
                <div key={x} className="line">
                    {line.map((word,i) => (
                        <fragment key={i}>
                            <span className="chordSlot">
                                <button className="chordBtn">+</button>
                            </span>
                            <span key={i} className="word">
                                {word.chord ? (<span className="chord">{word.chord}</span>
                                ) : (<button className="chordBtn">+</button>) }

                                <span className="text">{word.text}</span>
                            </span>

                            <span className="chordSlot">
                                <button className="chordBtn">+</button>
                            </span>
                        </fragment>
                    ))}
                </div>
              ))}
            </div>
        </div>
    );
}

export default LyricsField;