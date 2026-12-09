import './ChordModal.css'

function ChordModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="chordModal">
            <div className="chordModalBox" >
                <h1>Add Chord</h1>
                <input type="text" placeholder="Enter chord name" />
                <button onClick={onClose}>Close</button>
            </div> 
        </div>
    )
}

export default ChordModal;  