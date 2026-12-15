import { useState } from "react";

import NavBar from "../components/common/NavBar";
import LyricsField from "../components/section/LyricsField.jsx";
import LyricsInput from "../components/section/lyricsInput.jsx";

import parseLyrics from "../utils/parseLyrics";

import './AddSongPage.css';


function AddSongPage(){

        const [lyrics, setLyrics] = useState("");
        const handleSetLyrics = (e) => {
            setLyrics(e.target.value);
        };
        
        const lines = parseLyrics(lyrics);

    return(
        <>
            <NavBar></NavBar>
            <div className="songInfoField">

                <div className="titleAndArtist">
                    <div >
                        <p className="fieldTitle">TITLE</p>
                        <input className="inputField" type="text" />
                    </div>

                    <div>
                        <p className="fieldTitle">ARTIST / COMPOSER</p>
                        <input className="inputField" type="text" />
                    </div>
                </div>

                <div className="performanceSetting">
                    <div>
                        <p className="fieldTitle">ROOT KEY</p>
                        <input className="inputField" type="text" />
                    </div>
                    <div>
                        <p className="fieldTitle">CAPO POSITION</p>
                        <input className="inputField" type="text" />
                    </div>
                    <div>
                        <p className="fieldTitle">TEMPO / BPM</p>
                        <input className="inputField" type="text" />
                    </div>
                    <div>
                        <p className="fieldTitle">TIME SIG</p>
                        <input className="inputField" type="text" />
                    </div>
                </div>
            </div>

            <div className="sectionAndLyrics">
                <div className="songStructure"> 
                    <button className="AddSectionBtn">Add Section</button>
                    <button className="SectionBtn">Chorus</button>
                    <button className="SectionBtn">Verse</button>
                    <button className="SectionBtn">Pre-Chorus</button>
                    <button className="SectionBtn">Verse</button>
                </div>

                <div className="lyricsSection">
                    <LyricsField lines={lines}></LyricsField>
                </div>

                <div className="lyricsInput">
                    <LyricsInput lyrics={lyrics} setLyrics={handleSetLyrics}></LyricsInput>
                </div>
            </div>


        </>
    )
}

export default AddSongPage;