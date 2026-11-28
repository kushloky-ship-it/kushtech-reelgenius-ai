
function createReel() {
    document.getElementById("create").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("idea").focus();
}

function generateScript() {

    const idea = document.getElementById("idea").value.trim();
    const duration = document.getElementById("duration").value;
    const style = document.getElementById("style").value;
    const language = document.getElementById("language").value;

    const result = document.getElementById("result");

    if (!idea) {
        result.innerHTML = "⚠️ Please enter your video idea first.";
        return;
    }

    result.innerHTML = "✨ Creating your video script...";

    setTimeout(() => {

        const hooks = language === "Kiswahili"
            ? [
                "Hebu sikia hii!",
                "Kuna jambo muhimu unahitaji kujua.",
                "Usipite bila kusikia ujumbe huu!"
            ]
            : [
                "Stop scrolling! You need to hear this.",
                "Here is something you should never forget.",
                "This could change the way you think."
            ];

        const hook = hooks[Math.floor(Math.random() * hooks.length)];

        const script = `
🎬 REELGENIUS AI
YOUR GENERATED VIDEO SCRIPT

━━━━━━━━━━━━━━━━━━━━

📌 TOPIC:
${idea}

⏱️ DURATION:
${duration} seconds

🎨 VIDEO STYLE:
${style}

🌍 LANGUAGE:
${language}

━━━━━━━━━━━━━━━━━━━━

🎯 SCENE 1: THE HOOK

${hook}

🎥 Visual: Start with an engaging close-up shot.
🎙️ Voiceover: ${hook}

━━━━━━━━━━━━━━━━━━━━

🎯 SCENE 2: MAIN MESSAGE

🎥 Visual: Show relevant cinematic footage related to:
${idea}

🎙️ Voiceover:
${idea}

Make the message interesting, meaningful and engaging.
Use storytelling to keep viewers watching.

━━━━━━━━━━━━━━━━━━━━

🎯 SCENE 3: THE CONCLUSION

🎥 Visual: Show an inspiring final scene.

🎙️ Voiceover:
Remember, every great journey starts with one step.

━━━━━━━━━━━━━━━━━━━━

📢 CALL TO ACTION

${language === "Kiswahili"
    ? "Like, share na follow kwa ujumbe zaidi!"
    : "Like, share and follow for more content!"}

━━━━━━━━━━━━━━━━━━━━

#ReelGeniusAI #${style.replace(/\s+/g, "")} #Reels
`;

        result.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "✨ Your Script Is Ready!";

        const output = document.createElement("pre");
        output.textContent = script;

        output.style.whiteSpace = "pre-wrap";
        output.style.fontFamily = "inherit";
        output.style.marginTop = "15px";

        const copyButton = document.createElement("button");
        copyButton.textContent = "📋 Copy Script";

        copyButton.onclick = async function() {
            await navigator.clipboard.writeText(script);
            copyButton.textContent = "✓ Copied!";
        };

        result.appendChild(heading);
        result.appendChild(output);
        result.appendChild(copyButton);

    }, 1200);
}
