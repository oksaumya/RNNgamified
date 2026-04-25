// --- ACTIVITY 1: JOB INTERVIEW (Drag and Drop) ---

function allowDrop(ev) {
    ev.preventDefault();
    ev.currentTarget.classList.add('drag-over');
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    ev.dataTransfer.effectAllowed = "move";
}

function drop(ev) {
    ev.preventDefault();
    const dropZone = ev.currentTarget;
    dropZone.classList.remove('drag-over');

    const data = ev.dataTransfer.getData("text");
    const originalElement = document.getElementById(data);

    // Logic: Check if match is correct
    const expected = dropZone.getAttribute('data-expected');
    const feedback = document.getElementById("job-game-feedback");

    if (data === expected) {
        // Correct Match
        // Clone the element to drop it
        const clone = originalElement.cloneNode(true);
        clone.draggable = false; // Disable dragging once placed
        clone.style.width = "100%"; // Fit container
        clone.style.margin = "0";

        // Remove placeholder and append
        dropZone.innerHTML = "";
        dropZone.appendChild(clone);
        dropZone.classList.add('correct');

        // Hide original from top list
        originalElement.style.display = "none";

        // Check for Win
        checkGameWin();

        feedback.textContent = "✅ Excellent match!";
        feedback.className = "feedback-msg success-msg";
    } else {
        // Wrong Match
        feedback.textContent = "❌ Not quite! That candidate doesn't have the right skills.";
        feedback.className = "feedback-msg error-msg";
        setTimeout(() => {
            feedback.textContent = "";
        }, 2000);
    }
}

function checkGameWin() {
    const hidden = document.querySelectorAll('.candidates .draggable[style*="display: none"]');
    if (hidden.length === 3) {
        document.getElementById("job-game-feedback").textContent = "🏆 ALL HIRED! You've built the perfect AI team.";
    }
}


// --- ACTIVITY 2: AI DOCTOR (Diagnosis) ---

function checkDoctor() {
    const diag1 = document.getElementById("diagnosis-1").value;
    const diag2 = document.getElementById("diagnosis-2").value;
    const r1 = document.getElementById("result-1");
    const r2 = document.getElementById("result-2");

    // Reset
    r1.textContent = "";
    r2.textContent = "";

    // Case 1
    if (diag1 === "correct") {
        r1.textContent = "✅ Cured!";
    } else if (diag1 === "wrong") {
        r1.textContent = "❌ Patient died (Network crashed).";
    }

    // Case 2
    if (diag2 === "correct") {
        r2.textContent = "✅ Cured!";
    } else if (diag2 === "wrong") {
        r2.textContent = "❌ Still failing.";
    }

    if (diag1 === "correct" && diag2 === "correct") {
        alert("🎉 Congratulations, Doctor! You clearly understand why we need different networks.");
    }
}

// --- VISUALIZATION: HIDDEN LAYERS (ART STUDIO) ---

function showLayer(layerNum) {
    const canvas = document.getElementById("art-canvas");
    const desc = document.getElementById("layer-description");
    const btn2 = document.getElementById("layer-btn-2");
    const btn3 = document.getElementById("layer-btn-3");

    // Reset all buttons visual state (optional, can keep focus)

    if (layerNum === 1) {
        canvas.textContent = "⬜⬛ 🔳"; // Pixels
        canvas.style.background = "#ddd";
        desc.textContent = "Layer 1 (The Rookies): 'I think I see a straight line...'";
        btn2.disabled = false; // Unlock next
    }
    else if (layerNum === 2) {
        canvas.textContent = "👂 👁️ 〰️"; // Ear, Eye, Whiskers
        canvas.style.background = "#bbb";
        desc.textContent = "Layer 2 (The Artists): 'Wait! If we combine these lines... we get an Ear and an Eye!'";
        btn3.disabled = false; // Unlock next
    }
    else if (layerNum === 3) {
        canvas.textContent = "🐱 ✨"; // Cat
        canvas.style.background = "#fff";
        canvas.style.border = "5px solid gold"; // Celebration
        desc.textContent = "Output (The Boss): 'Great work team. It is definitely a cat.' 🐱";
    }
}

// --- ACTIVITY 2.5: RULE DESIGNER (NEW) ---
function checkRuleDesign() {
    const r1 = document.getElementById("rule-design-1").value;
    const r2 = document.getElementById("rule-design-2").value;
    const fb = document.getElementById("rule-feedback");
    const icon1 = document.getElementById("rule-result-1");
    const icon2 = document.getElementById("rule-result-2");

    let msg = "";
    let correct = true;

    // Scenario 1: Filter noise -> ReLU
    if (r1 === "relu") {
        icon1.textContent = "✅";
    } else {
        icon1.textContent = "❌";
        correct = false;
        msg += "Scenario 1: We need to filtering junk (negative values). ReLU is best for this! ";
    }

    // Scenario 2: Probability -> Sigmoid
    if (r2 === "sigmoid") {
        icon2.textContent = "✅";
    } else {
        icon2.textContent = "❌";
        correct = false;
        msg += "Scenario 2: We need a % probability. Sigmoid is the only one that outputs 0 to 1. ";
    }

    if (correct) {
        fb.textContent = "🏆 Brain Fixed! The team now knows what to do.";
        fb.className = "feedback-msg success-msg";
    } else {
        fb.textContent = msg;
        fb.className = "feedback-msg error-msg";
    }
}

// --- ACTIVITY 3: ACTIVATION GAME (Module 2) ---

function checkRNNConcept() {
    const input = document.getElementById("rnn-check-input").value;
    const feedback = document.getElementById("rnn-check-feedback");

    if (input === "next_step") {
        feedback.textContent = "🏆 Correct! The memory is passed to the Next Step (t+1).";
        feedback.className = "feedback-msg success-msg";
    } else if (input === "") {
        feedback.textContent = "⚠️ Please select an answer.";
        feedback.className = "feedback-msg";
    } else {
        feedback.textContent = "❌ Not quite. Think about the TV show analogy. Where does the 'Story So Far' go?";
        feedback.className = "feedback-msg error-msg";
    }
}

function checkActivationGame() {
    // Inputs
    const relu1 = parseFloat(document.getElementById("relu-input-1").value);
    const relu2 = parseFloat(document.getElementById("relu-input-2").value);
    const sigmoid1 = parseFloat(document.getElementById("sigmoid-input-1").value);

    // Goals
    // ReLU(-100) -> 0
    // ReLU(50) -> 50
    // Sigmoid(0) -> 0.5

    const feedback = document.getElementById("activation-feedback");

    let isCorrect = true;
    let msg = "";

    if (relu1 !== 0) {
        isCorrect = false;
        msg += "❌ [-100]: ReLU is the OPTIMIST. It ignores negativity (makes it 0). ";
    }

    if (relu2 !== 50) {
        isCorrect = false;
        msg += "❌ [+50]: ReLU keeps positive numbers exactly as they are. ";
    }

    if (sigmoid1 !== 0.5) {
        isCorrect = false;
        msg += "❌ [0]: Sigmoid balances 0 (neutral) to exactly 50% probability (0.5). ";
    }

    if (isCorrect) {
        feedback.textContent = "🏆 PERFECT! You think just like a Neural Network.";
        feedback.className = "feedback-msg success-msg";
    } else {
        feedback.textContent = msg;
        feedback.className = "feedback-msg error-msg";
    }
}

// --- MODULE 3: RNN SENTENCE PROCESSOR ---

let rnnStep = 0;
const rnnData = [
    { word: "This", memory: "[ 'This' ]", sentiment: "Neutral 😐" },
    { word: "movie", memory: "[ 'This', 'movie' ]", sentiment: "Neutral 😐" },
    { word: "was", memory: "[ 'This', 'movie', 'was' ]", sentiment: "Neutral 😐" },
    { word: "amazing", memory: "[ 'This', 'movie', 'was', 'amazing' ]", sentiment: "POSITIVE! 🤩" }
];

function stepRNN() {
    if (rnnStep < rnnData.length) {
        // Highlight Word
        document.querySelectorAll('.word').forEach(el => el.classList.remove('active'));
        document.getElementById(`word-${rnnStep + 1}`).classList.add('active');

        // Update Memory
        const memDisplay = document.getElementById("rnn-memory-display");
        memDisplay.textContent = rnnData[rnnStep].memory;

        // Simple flash animation
        memDisplay.style.transition = "none";
        memDisplay.style.backgroundColor = "yellow";
        setTimeout(() => {
            memDisplay.style.transition = "background-color 0.5s";
            memDisplay.style.backgroundColor = "transparent";
        }, 100);

        // Update Sentiment
        document.getElementById("rnn-sentiment").textContent = "Sentiment: " + rnnData[rnnStep].sentiment;

        rnnStep++;

        // Update Button Text
        const btn = document.getElementById("rnn-step-btn");
        if (rnnStep < rnnData.length) {
            btn.textContent = `Step ${rnnStep + 1}: Read '${rnnData[rnnStep].word}'`;
        } else {
            btn.textContent = "Finished! (Reset to start over)";
            btn.disabled = true;
        }
    }
}

function resetRNN() {
    rnnStep = 0;
    document.querySelectorAll('.word').forEach(el => el.classList.remove('active'));
    document.getElementById("rnn-memory-display").textContent = "[Empty - Waiting for input...]";
    document.getElementById("rnn-sentiment").textContent = "Sentiment: Neutral 😐";

    const btn = document.getElementById("rnn-step-btn");
    btn.textContent = "Step 1: Read 'This'";
    btn.disabled = false;
}
