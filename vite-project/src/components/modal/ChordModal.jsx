import './ChordModal.css'

function ChordModal({ isOpen, onClose, addChord }) {
    if (!isOpen) return null;

    return (
        <div className="chordModal">
            <div className="chordModalBox" >
                <h1 className="chordModalTitle">Add Chord</h1>
                    <select className="chordModalSelect" name="chords" id="chords">
                        <optgroup label="Major">
                            <option value="C">C</option>
                            <option value="C#">C#</option>
                            <option value="D">D</option>
                            <option value="D#">D#</option>
                            <option value="E">E</option>
                            <option value="F">F</option>
                            <option value="F#">F#</option>
                            <option value="G">G</option>
                            <option value="G#">G#</option>
                            <option value="A">A</option>
                            <option value="A#">A#</option>
                            <option value="B">B</option>
                        </optgroup>

                        <optgroup label="Minor">
                            <option value="Cm">Cm</option>
                            <option value="C#m">C#m</option>
                            <option value="Dm">Dm</option>
                            <option value="D#m">D#m</option>
                            <option value="Em">Em</option>
                            <option value="Fm">Fm</option>
                            <option value="F#m">F#m</option>
                            <option value="Gm">Gm</option>
                            <option value="G#m">G#m</option>
                            <option value="Am">Am</option>
                            <option value="A#m">A#m</option>
                            <option value="Bm">Bm</option>
                        </optgroup>

                        <optgroup label="Dominant 7th">
                            <option value="C7">C7</option>
                            <option value="C#7">C#7</option>
                            <option value="D7">D7</option>
                            <option value="D#7">D#7</option>
                            <option value="E7">E7</option>
                            <option value="F7">F7</option>
                            <option value="F#7">F#7</option>
                            <option value="G7">G7</option>
                            <option value="G#7">G#7</option>
                            <option value="A7">A7</option>
                            <option value="A#7">A#7</option>
                            <option value="B7">B7</option>
                        </optgroup>

                        <optgroup label="Major 7th">
                            <option value="Cmaj7">Cmaj7</option>
                            <option value="C#maj7">C#maj7</option>
                            <option value="Dmaj7">Dmaj7</option>
                            <option value="D#maj7">D#maj7</option>
                            <option value="Emaj7">Emaj7</option>
                            <option value="Fmaj7">Fmaj7</option>
                            <option value="F#maj7">F#maj7</option>
                            <option value="Gmaj7">Gmaj7</option>
                            <option value="G#maj7">G#maj7</option>
                            <option value="Amaj7">Amaj7</option>
                            <option value="A#maj7">A#maj7</option>
                            <option value="Bmaj7">Bmaj7</option>
                        </optgroup>

                        <optgroup label="Minor 7th">
                            <option value="Cm7">Cm7</option>
                            <option value="C#m7">C#m7</option>
                            <option value="Dm7">Dm7</option>
                            <option value="D#m7">D#m7</option>
                            <option value="Em7">Em7</option>
                            <option value="Fm7">Fm7</option>
                            <option value="F#m7">F#m7</option>
                            <option value="Gm7">Gm7</option>
                            <option value="G#m7">G#m7</option>
                            <option value="Am7">Am7</option>
                            <option value="A#m7">A#m7</option>
                            <option value="Bm7">Bm7</option>
                        </optgroup>

                        <optgroup label="Suspended">
                            <option value="Csus2">Csus2</option>
                            <option value="Csus4">Csus4</option>
                            <option value="Dsus2">Dsus2</option>
                            <option value="Dsus4">Dsus4</option>
                            <option value="Esus2">Esus2</option>
                            <option value="Esus4">Esus4</option>
                            <option value="Fsus2">Fsus2</option>
                            <option value="Fsus4">Fsus4</option>
                            <option value="Gsus2">Gsus2</option>
                            <option value="Gsus4">Gsus4</option>
                            <option value="Asus2">Asus2</option>
                            <option value="Asus4">Asus4</option>
                        </optgroup>

                        <optgroup label="Diminished & Augmented">
                            <option value="Cdim">Cdim</option>
                            <option value="C#dim">C#dim</option>
                            <option value="Ddim">Ddim</option>
                            <option value="D#dim">D#dim</option>
                            <option value="Edim">Edim</option>
                            <option value="Fdim">Fdim</option>
                            <option value="F#dim">F#dim</option>
                            <option value="Gdim">Gdim</option>
                            <option value="G#dim">G#dim</option>
                            <option value="Adim">Adim</option>
                            <option value="A#dim">A#dim</option>
                            <option value="Bdim">Bdim</option>

                            <option value="Caug">Caug</option>
                            <option value="Daug">Daug</option>
                            <option value="Eaug">Eaug</option>
                            <option value="Faug">Faug</option>
                            <option value="Gaug">Gaug</option>
                            <option value="Aaug">Aaug</option>
                            <option value="Baug">Baug</option>
                        </optgroup>

                        <optgroup label="Extended Chords">
                            <option value="Cadd9">Cadd9</option>
                            <option value="Cmadd9">Cmadd9</option>
                            <option value="C9">C9</option>
                            <option value="Cm9">Cm9</option>
                            <option value="Cmaj9">Cmaj9</option>
                            <option value="C11">C11</option>
                            <option value="Cm11">Cm11</option>
                            <option value="C13">C13</option>
                            <option value="Cm13">Cm13</option>
                            <option value="Cmaj13">Cmaj13</option>
                        </optgroup>

                        <optgroup label="Other Common Chords">
                            <option value="C6">C6</option>
                            <option value="Cm6">Cm6</option>
                            <option value="C7sus4">C7sus4</option>
                            <option value="C7sus2">C7sus2</option>
                            <option value="Cmaj7#11">Cmaj7#11</option>
                            <option value="C7b9">C7b9</option>
                            <option value="C7#9">C7#9</option>
                            <option value="C7b5">C7b5</option>
                            <option value="C7#5">C7#5</option>
                            <option value="Cm7b5">Cm7b5</option>
                            <option value="Cdim7">Cdim7</option>
                            <option value="Caug7">Caug7</option>
                        </optgroup>
                    </select>
                    <div className="chordModalButtons">
                        <button className="addModalButton" onClick={addChord}>Add</button>
                        <button className="cancelModalButton" onClick={onClose}>Cancel</button>
                    </div>
            </div> 
        </div>
    )
}

export default ChordModal;  