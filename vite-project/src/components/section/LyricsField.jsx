import './LyricsField.css';

function LyricsField(){
    const lines = [
        [
            { chord: "A", text: "Amazing" },
            { chord: "D", text: "grace" },
            { chord: "E",  text: "how" },
            { chord: "A", text: "sweet" },
            { chord: "D",  text: "sound" },
            { chord: "E", text: "" },
        ],
        [
            { chord: "", text: "That" },
            { chord: "",  text: "saved" },
            { chord: "",  text: "a" },
            { chord: "", text: "wretch" },
            { chord: "",  text: "like" },
            { chord: "",  text: "me" },
            { chord: "",  text: "me" },
        ],
    ];
    return(
        <div>
            <div className="LyricsPreview">
              {lines.map((line, x) => (
                <div key={x} className="line">
                    
                        <button className="first-chordBtn">+</button>

                    {line.map((word,i) => (
                        <fragment key={i}>  
                            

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