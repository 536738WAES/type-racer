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

    // Elements
    const difficultySelect = document.getElementById("difficulty");
    const sampleText = document.getElementById("sample-text");
    const userInput = document.getElementById("user-input");
    const startBtn = document.getElementById("start-btn");
    const stopBtn = document.getElementById("stop-btn");
    const levelDisplay = document.getElementById("level");
    const timeDisplay = document.getElementById("time");
    const wpmDisplay = document.getElementById("wpm");

    // Test state
    let startTime = 0;
    let currentText = "";

    /**
     * Returns a random item from an array
     */
    const getRandomText = (textArray) =>
        textArray[Math.floor(Math.random() * textArray.length)];

    /**
     * Shows a random sample text for the selected difficulty
     */
    const updateSampleText = () => {
        currentText = getRandomText(texts[difficultySelect.value]);
        sampleText.textContent = currentText;
    };

    /**
     * Colours each sample word as the user types:
     * blue if typed correctly, red and underlined if not
     */
    const highlightWords = () => {
        const sampleWords = currentText.split(" ");
        const typedWords = userInput.value.trim().split(/\s+/);
        const fragment = document.createDocumentFragment();

        sampleWords.forEach((word, i) => {
            const span = document.createElement("span");
            span.textContent = word;
            if (userInput.value.trim() !== "" && i < typedWords.length) {
                span.className = typedWords[i] === word ? "word-correct" : "word-incorrect";
            }
            fragment.append(span, " ");
        });

        sampleText.replaceChildren(fragment);
    };

    /**
     * Counts words typed correctly, comparing word by word with the sample text
     */
    const countCorrectWords = (typed, sample) => {
        const typedWords = typed.trim().split(/\s+/);
        const sampleWords = sample.trim().split(/\s+/);
        return typedWords.filter((word, i) => word === sampleWords[i]).length;
    };

    /**
     * Words per minute, rounded to a whole number
     */
    const calculateWpm = (correctWords, seconds) =>
        seconds > 0 ? Math.round(correctWords / (seconds / 60)) : 0;

    /**
     * Writes the level, time and WPM into the results area
     */
    const displayResults = (seconds, wpm) => {
        levelDisplay.textContent = difficultySelect.selectedOptions[0].text;
        timeDisplay.textContent = seconds.toFixed(2);
        wpmDisplay.textContent = wpm;
    };

    /**
     * Starts the timer and unlocks the typing area
     */
    const startTest = () => {
        startTime = performance.now();
        startBtn.disabled = true;
        stopBtn.disabled = false;
        userInput.disabled = false;
        userInput.value = "";
        sampleText.textContent = currentText;
        userInput.focus();
    };

    /**
     * Stops the timer, locks the typing area and shows the results
     */
    const stopTest = () => {
        const seconds = (performance.now() - startTime) / 1000;
        startBtn.disabled = false;
        stopBtn.disabled = true;
        userInput.disabled = true;

        const correctWords = countCorrectWords(userInput.value, currentText);
        displayResults(seconds, calculateWpm(correctWords, seconds));
    };

    difficultySelect.addEventListener("change", updateSampleText);
    startBtn.addEventListener("click", startTest);
    stopBtn.addEventListener("click", stopTest);
    userInput.addEventListener("input", highlightWords);

    // Start with a random text from the default difficulty
    updateSampleText();
});
