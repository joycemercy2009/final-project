
/* =====================================
   1. Get HTML Elements
===================================== */

const promptInput = document.getElementById("promptInput");

const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreValue = document.getElementById("scoreValue");
const progressBar = document.getElementById("progressBar");
const rating = document.getElementById("rating");

const suggestions = document.getElementById("suggestions");
const errorMessage = document.getElementById("errorMessage");
const charCount = document.getElementById("charCount");


/* =====================================
   2. Component Keywords
===================================== */

// Keywords are checked without considering case.

const components = {

    role: {
        keywords: [
            "act as",
            "you are",
            "as a",
            "role",
            "expert",
            "professional",
            "specialist",
            "teacher",
            "consultant"
        ],

        suggestion:
            "Add a role to your prompt. Example: Act as a professional teacher."
    },

    task: {
        keywords: [
            "task",
            "explain",
            "write",
            "create",
            "generate",
            "summarize",
            "analyze",
            "design",
            "solve",
            "compare",
            "describe",
            "develop",
            "provide",
            "prepare"
        ],

        suggestion:
            "Clearly mention what the AI should do. Example: Explain the concept of machine learning."
    },

    context: {
        keywords: [
            "context",
            "background",
            "audience",
            "college students",
            "students",
            "beginner",
            "scenario",
            "purpose",
            "for example",
            "for my",
            "for a",
            "in the field",
            "given"
        ],

        suggestion:
            "Include background information. Example: This explanation is intended for college students."
    },

    constraints: {
        keywords: [
            "constraint",
            "must",
            "should",
            "do not",
            "don't",
            "avoid",
            "only",
            "limit",
            "maximum",
            "minimum",
            "at least",
            "no more than",
            "within",
            "less than",
            "under"
        ],

        suggestion:
            "Add rules or limitations. Example: Keep the answer under 300 words and use simple language."
    },

    format: {
        keywords: [
            "format",
            "bullet points",
            "bullet",
            "table",
            "json",
            "markdown",
            "paragraph",
            "numbered list",
            "output",
            "structure",
            "headings",
            "steps",
            "list"
        ],

        suggestion:
            "Specify the expected output format. Example: Present the answer in bullet points."
    }

};


/* =====================================
   3. Component Display Names
===================================== */

const componentNames = {
    role: "Role",
    task: "Task",
    context: "Context",
    constraints: "Constraints",
    format: "Output Format"
};


/* =====================================
   4. Update Character Counter
===================================== */

promptInput.addEventListener("input", function () {

    charCount.textContent =
        `${promptInput.value.length} characters`;

    errorMessage.style.display = "none";

});


/* =====================================
   5. Check Prompt Button
===================================== */

checkBtn.addEventListener("click", function () {

    const prompt = promptInput.value.trim();

    // Check for empty input

    if (prompt === "") {

        errorMessage.textContent =
            "Please enter a prompt before checking.";

        errorMessage.style.display = "block";

        promptInput.focus();

        return;
    }

    errorMessage.style.display = "none";

    analyzePrompt(prompt);

});


/* =====================================
   6. Analyze Prompt
===================================== */

function analyzePrompt(prompt) {

    // Convert prompt into lowercase
    // This makes detection case-insensitive.

    const lowerPrompt = prompt.toLowerCase();

    let totalScore = 0;

    const detectedComponents = {};

    // Check each of the five components

    for (const component in components) {

        const keywords = components[component].keywords;

        const detected = keywords.some(keyword =>
            lowerPrompt.includes(keyword.toLowerCase())
        );

        detectedComponents[component] = detected;

        // Give 20 marks if detected

        if (detected) {
            totalScore += 20;
        }

        updateComponent(
            component,
            detected
        );

    }

    // Update score and results

    updateScore(totalScore);

    updateRating(totalScore);

    showSuggestions(detectedComponents);

}


/* =====================================
   7. Update Component Status
===================================== */

function updateComponent(component, detected) {

    const item = document.getElementById(
        component + "Item"
    );

    const status = document.getElementById(
        component + "Status"
    );

    const marks = document.getElementById(
        component + "Marks"
    );

    // Remove previous classes

    item.classList.remove("detected", "missing");

    if (detected) {

        item.classList.add("detected");

        status.textContent = "✓";

        marks.textContent = "20/20";

    } else {

        item.classList.add("missing");

        status.textContent = "✕";

        marks.textContent = "0/20";

    }

}


/* =====================================
   8. Update Score and Progress Bar
===================================== */

function updateScore(score) {

    scoreValue.textContent = score;

    // Animate the progress bar

    progressBar.style.width = "0%";

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            progressBar.style.width = score + "%";

        });

    });

}


/* =====================================
   9. Display Performance Rating
===================================== */

function updateRating(score) {

    if (score === 100) {

        rating.textContent = "🏆 Excellent!";

    } else if (score === 80) {

        rating.textContent = "🌟 Very Good!";

    } else if (score === 60) {

        rating.textContent = "👍 Good!";

    } else if (score === 40) {

        rating.textContent = "📈 Average";

    } else {

        rating.textContent = "💡 Needs Improvement";

    }

}


/* =====================================
   10. Display Improvement Suggestions
===================================== */

function showSuggestions(detectedComponents) {

    suggestions.innerHTML = "";

    let missingCount = 0;

    // Check which components are missing

    for (const component in detectedComponents) {

        if (!detectedComponents[component]) {

            missingCount++;

            const suggestion = document.createElement("div");

            suggestion.className = "suggestion-item";

            const title = document.createElement("strong");

            title.textContent =
                "✦ Missing: " + componentNames[component];

            const description = document.createElement("p");

            description.textContent =
                components[component].suggestion;

            suggestion.appendChild(title);

            suggestion.appendChild(description);

            suggestions.appendChild(suggestion);

        }

    }

    // Display success message if everything is detected

    if (missingCount === 0) {

        const successMessage = document.createElement("div");

        successMessage.className = "suggestion-item";

        successMessage.style.background = "#edfaf3";

        successMessage.style.borderLeftColor = "#20a464";

        successMessage.style.color = "#23764c";

        successMessage.textContent =
            "🎉 Excellent! Your prompt contains all five components. Keep up the good work!";

        suggestions.appendChild(successMessage);

    }

}


/* =====================================
   11. Load Sample Prompt
===================================== */

sampleBtn.addEventListener("click", function () {

    promptInput.value =
        "Act as a professional computer science teacher. " +
        "Explain artificial intelligence and its applications " +
        "to college students. Include simple real-world examples " +
        "for beginners. Keep the explanation under 300 words " +
        "and use simple language. Present the answer in " +
        "bullet points with clear headings.";

    // Update character count

    charCount.textContent =
        `${promptInput.value.length} characters`;

    errorMessage.style.display = "none";

});


/* =====================================
   12. Clear and Reset Application
===================================== */

clearBtn.addEventListener("click", function () {

    // Clear prompt

    promptInput.value = "";

    charCount.textContent = "0 characters";

    // Reset score

    scoreValue.textContent = "0";

    // Reset progress bar

    progressBar.style.width = "0%";

    // Reset rating

    rating.textContent = "Waiting for analysis...";

    // Reset component statuses

    for (const component in components) {

        const item = document.getElementById(
            component + "Item"
        );

        const status = document.getElementById(
            component + "Status"
        );

        const marks = document.getElementById(
            component + "Marks"
        );

        item.classList.remove("detected", "missing");

        status.textContent = "—";

        marks.textContent = "0/20";

    }

    // Reset suggestions

    suggestions.innerHTML = "";

    const emptyMessage = document.createElement("p");

    emptyMessage.className = "empty-suggestion";

    emptyMessage.textContent =
        "Your improvement suggestions will appear here after analysis.";

    suggestions.appendChild(emptyMessage);

    // Hide error message

    errorMessage.style.display = "none";

    // Focus input

    promptInput.focus();

});
