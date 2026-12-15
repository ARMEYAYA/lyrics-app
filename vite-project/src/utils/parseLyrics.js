const parseLyrics = (text) =>
    text.split("\n").map((line) =>
        line
            .split(/\s+/)
            .filter(Boolean)
            .map((word) => ({ chord: "", text: word }))
    );

export default parseLyrics;