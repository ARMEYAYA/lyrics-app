import './LyricsField.css';

function LyricsField(){
    const lines = [
        [
            { chord: "G", text: "Amazing" },
            { chord: "C", text: "grace" },
            { chord: "",  text: "how" },
            { chord: "D", text: "sweet" },
            { chord: "",  text: "sound" },
            { chord: "D", text: "" },
        ],
        [
            { chord: "G", text: "That" },
            { chord: "",  text: "saved" },
            { chord: "",  text: "a" },
            { chord: "D", text: "wretch" },
            { chord: "",  text: "like" },
            { chord: "",  text: "me" },
        ],
    ];
    return(
        <div>
            <div className="LyricsPreview">
              {lines.map((line, x) => (
                <div key={x} className="line">
                    {line.map((word,i) => (
                        <span key={i} className="word">
                            {word.chord ? (<span className="chord">{word.chord}</span>
                            ) : (<button className="chordBtn">+</button>) }

                            <span className="text">{word.text}</span>
                        </span>
                    ))}
                </div>
              ))}
            </div>
        </div>
    );
}

export default LyricsField;