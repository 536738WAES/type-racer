document.addEventListener("DOMContentLoaded", () => {
    // Sample texts grouped by difficulty, keyed to the <select> option values
    const texts = {
        easy: [
            "The cat sat on the mat.",
            "A quick brown fox jumps over the lazy dog.",
            "She sells seashells by the seashore."
        ],
        medium: [
            "To be or not to be, that is the question.",
            "All that glitters is not gold.",
            "A journey of a thousand miles begins with a single step."
        ],
        hard: [
            "It was the best of times, it was the worst of times.",
            "In the beginning God created the heavens and the earth.",
            "The only thing we have to fear is fear itself."
        ]
    };

    const difficultySelect = document.getElementById("difficulty");
    const sampleText = document.getElementById("sample-text");

    /**
     * Returns a random item from an array
     */
    const getRandomText = (textArray) =>
        textArray[Math.floor(Math.random() * textArray.length)];

    /**
     * Shows a random sample text for the selected difficulty
     */
    const updateSampleText = () => {
        sampleText.textContent = getRandomText(texts[difficultySelect.value]);
    };

    difficultySelect.addEventListener("change", updateSampleText);

    // Start with a random text from the default difficulty
    updateSampleText();
});
