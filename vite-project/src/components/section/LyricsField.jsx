import { useState } from "react";

import ChordModal from "../modal/ChordModal"

import './LyricsField.css';


function LyricsField(){

    const [isOpen, setIsOpen] = useState(false);
    const openModal = () => setIsOpen(true)
    const closeModal = () => setIsOpen(false)

    const lines = [
        [
            { chord: "A", text: "Amazing" },
            { chord: "D", text: "grace" },
            { chord: "E",  text: "" },
            { chord: "A", text: "sweet" },
            { chord: "D",  text: "" },
            { chord: "E", text: "" },
        ],
        [
            { chord: "", text: "That" },
            { chord: "",  text: "saved" },
            { chord: "",  text: "a" },
            { chord: "", text: "wretch" },
            { chord: "",  text: "like" },
            { chord: "",  text: "me" },
            { chord: "A",  text: "" },
        ],
    ];
    return(
        <div>
            <div className="LyricsPreview">
              {lines.map((line, x) => (
                <div key={x} className="line">
                    
                        <button className="first-chordBtn" onClick={openModal}>+</button>

                    {line.map((word,i) => (
                        <fragment key={i}>  
                            

                            <span key={i} className="word">
                                {word.chord ? (<span className="chord">{word.chord}</span>
                                ) : (<button className="chordBtn" onClick={openModal}>+</button>) }

                                <span className="text">{word.text}</span>
                            </span>

                            <span className="chordSlot">
                                <button className="chordBtn" onClick={openModal}>+</button>
                            </span>
                        </fragment>
                    ))}
                </div>
              ))}
            </div>

            <ChordModal isOpen = {isOpen} onClose={closeModal}/>
        </div>


    );
}

export default LyricsField;