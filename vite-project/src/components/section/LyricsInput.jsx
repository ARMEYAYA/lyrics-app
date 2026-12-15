import './LyricsInput.css'

function LyricsInput({ lyrics, setLyrics }) {
    return(
        <div className="LyricsInputContainer">
            <h1 className="LyricsInputTitle">Lyrics</h1>
            <textarea 
                className="LyricsInputField" 
                placeholder="Enter lyrics here..." 
                value={lyrics}
                onChange={setLyrics}
            ></textarea>
        </div>
    )
};
export default LyricsInput;
