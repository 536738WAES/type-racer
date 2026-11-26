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
    const retryBtn = document.getElementById("retry-btn");
    const levelDisplay = document.getElementById("level");
    const timeDisplay = document.getElementById("time");
    const wpmDisplay = document.getElementById("wpm");

    // Test state
    let startTime = 0;
    let currentText = "";
    let testRunning = false;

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
     * Puts the results area back to its starting values
     */
    const resetResults = () => {
        levelDisplay.textContent = "-";
        timeDisplay.textContent = "0";
        wpmDisplay.textContent = "0";
    };

    /**
     * Starts the timer on the first key press
     */
    const startTest = () => {
        testRunning = true;
        startTime = performance.now();
        retryBtn.disabled = true;
        difficultySelect.disabled = true;
    };

    /**
     * Stops the timer, locks the typing area and shows the results
     */
    const stopTest = () => {
        const seconds = (performance.now() - startTime) / 1000;
        testRunning = false;
        userInput.disabled = true;
        retryBtn.disabled = false;
        difficultySelect.disabled = false;

        const correctWords = countCorrectWords(userInput.value, currentText);
        displayResults(seconds, calculateWpm(correctWords, seconds));
    };

    /**
     * Starts the test on the first input, then updates the word colours
     */
    const handleInput = () => {
        if (!testRunning && userInput.value.trim() !== "") {
            startTest();
        }
        highlightWords();
    };

    /**
     * Enter ends the test (instead of adding a new line)
     */
    const handleKeydown = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            if (testRunning) {
                stopTest();
            }
        }
    };

    /**
     * Sets up a fresh test: new sentence at the same level, empty and
     * enabled typing area, reset results, Retry disabled
     */
    const resetTest = () => {
        testRunning = false;
        updateSampleText();
        userInput.value = "";
        userInput.disabled = false;
        resetResults();
        retryBtn.disabled = true;
        userInput.focus();
    };

    difficultySelect.addEventListener("change", resetTest);
    userInput.addEventListener("input", handleInput);
    userInput.addEventListener("keydown", handleKeydown);
    retryBtn.addEventListener("click", resetTest);

    // Start with a random text from the default difficulty
    updateSampleText();
});
