
// =====================================
// NEXUS IDENTITY & DIGITAL CORE
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("intro-screen");
    const auth = document.getElementById("auth-screen");
    const dashboard = document.getElementById("app-screen");

    const loginTab = document.getElementById("login-tab");
    const registerTab = document.getElementById("register-tab");

    const heading = document.getElementById("auth-heading");
    const description = document.getElementById("auth-description");

    const nameField = document.getElementById("name-field");
    const nameInput = document.getElementById("user-name");
    const emailInput = document.getElementById("user-email");
    const passwordInput = document.getElementById("user-password");

    const form = document.getElementById("auth-form");
    const message = document.getElementById("auth-message");
    const showPassword = document.getElementById("show-password");

    let currentMode = "login";

    // STARTUP SEQUENCE

    setTimeout(function () {
        intro.classList.add("hidden");
        auth.classList.remove("hidden");
    }, 3500);

    // LOGIN MODE

    function showLogin() {

        currentMode = "login";

        heading.textContent = "Welcome Back";
        description.textContent = "Enter your digital world.";

        loginTab.classList.add("active-tab");
        registerTab.classList.remove("active-tab");

        nameField.classList.add("hidden");
        nameInput.required = false;

        passwordInput.autocomplete = "current-password";
        passwordInput.value = "";

        message.textContent = "";
    }

    // REGISTRATION MODE

    function showRegister() {

        currentMode = "register";

        heading.textContent = "Create Your Identity";
        description.textContent = "Begin your NEXUS journey.";

        registerTab.classList.add("active-tab");
        loginTab.classList.remove("active-tab");

        nameField.classList.remove("hidden");
        nameInput.required = true;

        passwordInput.autocomplete = "new-password";
        passwordInput.value = "";

        message.textContent = "";
    }

    loginTab.addEventListener("click", showLogin);
    registerTab.addEventListener("click", showRegister);

    // PASSWORD VISIBILITY

    showPassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            showPassword.textContent = "Hide Password";
        } else {
            passwordInput.type = "password";
            showPassword.textContent = "Show Password";
        }

    });

    // FORM SUBMISSION - PROTOTYPE MODE

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const name = nameInput.value.trim();

        if (!email || password.length < 8) {
            message.textContent =
                "Enter a valid email and password of at least 8 characters.";
            return;
        }

        if (currentMode === "register" && !name) {
            message.textContent = "Please enter your name.";
            return;
        }

        const displayName =
            currentMode === "register" ? name : "Explorer";

        message.textContent = "Initializing your NEXUS experience...";

        setTimeout(function () {

            auth.classList.add("hidden");
            dashboard.classList.remove("hidden");

            const welcomeHeading =
                dashboard.querySelector(".welcome h1");

            welcomeHeading.innerHTML =
                "Welcome, <span>" +
                displayName.replace(/[&<>"']/g, "") +
                ".</span>";

            window.scrollTo(0, 0);

        }, 800);

    });

    console.log("NEXUS CORE INITIALIZED");
    console.log("IDENTITY INTERFACE READY");

// NEXUS DEVICE LINK FUNCTIONALITY

const deviceNameInput = document.getElementById("device-name");
const deviceTypeInput = document.getElementById("device-type");
const addDeviceButton = document.getElementById("add-device-btn");
const deviceList = document.getElementById("device-list");
const deviceCount = document.getElementById("device-count");
const deviceMessage = document.getElementById("device-message");

let connectedDevices = [];

function renderDevices() {
    deviceCount.textContent = connectedDevices.length;
    deviceList.textContent = "";

    if (connectedDevices.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-devices";

        const symbol = document.createElement("span");
        symbol.textContent = "◇";

        const message = document.createElement("p");
        message.textContent = "No devices added yet.";

        const small = document.createElement("small");
        small.textContent = "Your devices will appear here.";

        empty.append(symbol, message, small);
        deviceList.appendChild(empty);
        return;
    }

    connectedDevices.forEach(function(device) {
        const card = document.createElement("div");
        card.className = "device-card";
card.style.cursor = "pointer";

card.addEventListener("click", function(event) {

    if (event.target.closest(".device-remove")) {
        return;
    }

    document.getElementById("details-device-name").textContent = device.name;

    document.getElementById("details-device-type").textContent = device.type;

    document.getElementById("details-device-id").textContent = device.id;
// NEXUS DEVICE HEALTH DATA

const battery = 85;

document.getElementById("device-battery").textContent = battery + "%";

document.getElementById("battery-fill").style.width = battery + "%";

document.getElementById("device-connection").textContent = "Demo Status";

document.getElementById("device-signal").textContent = "Not detected";

document.getElementById("device-activity").textContent = "Just now";
    const profile = document.getElementById("device-details");

    profile.classList.remove("hidden");

    profile.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
        const info = document.createElement("div");
        info.className = "device-info";

        const name = document.createElement("strong");
        name.textContent = device.name;

        const type = document.createElement("small");
        type.textContent = device.type + " • Added to NEXUS";

        const remove = document.createElement("button");
        remove.className = "device-remove";
        remove.textContent = "Remove";
        remove.dataset.id = device.id;

        info.append(name, type);
        card.append(info, remove);
        deviceList.appendChild(card);
    });
}

addDeviceButton.addEventListener("click", function() {
    const name = deviceNameInput.value.trim();

    if (!name) {
        deviceMessage.textContent = "Please enter a device name.";
        return;
    }

    const device = {
        id: Date.now(),
        name: name,
        type: deviceTypeInput.value
    };

    connectedDevices.push(device);

    renderDevices();

    deviceNameInput.value = "";
    deviceMessage.textContent = "Device added successfully!";
});

deviceList.addEventListener("click", function(event) {
    if (!event.target.classList.contains("device-remove")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    connectedDevices = connectedDevices.filter(function(device) {
        return device.id !== id;
    });

    renderDevices();
    deviceMessage.textContent = "Device removed.";
});

const closeProfileButton =
    document.getElementById("close-device-details");

closeProfileButton.addEventListener("click", function() {
    document.getElementById("device-details")
        .classList.add("hidden");

    document.querySelector(".device-list-section")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
});
// NEXUS DEVICE COMMAND CENTER

const commandResponse = document.getElementById("command-response");
const commandHistoryList = document.getElementById("command-history-list");

document.querySelectorAll(".command-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const command = button.dataset.command;
        let message = "";

        if (command === "sync") {
            message = "SYNC REQUEST SIMULATED. Hardware connection is not yet available.";
        }

        else if (command === "locate") {
            message = "DEVICE LOCATION UNAVAILABLE. Location integration is not yet connected.";
        }

        else if (command === "power") {
            message = "POWER STATUS: Demonstration mode. Remote power control is not available yet.";
        }

        else if (command === "refresh") {
            message = "SYSTEM REFRESH COMPLETE. NEXUS demonstration interface is up to date.";
        }

        commandResponse.textContent = message;

        const historyItem = document.createElement("p");
        historyItem.textContent =
            new Date().toLocaleTimeString() + " — " + message;

        commandHistoryList.prepend(historyItem);

    });

});
// NEXUS INTELLIGENCE CORE

const nexusAiInput = document.getElementById("ai-user-input");
const nexusAiSend = document.getElementById("ai-send-btn");
const nexusAiChat = document.getElementById("ai-chat-window");

function nexusAddMessage(message, className) {
    const messageElement = document.createElement("div");
    messageElement.className = "ai-message " + className;
    messageElement.textContent = message;

    nexusAiChat.appendChild(messageElement);
    nexusAiChat.scrollTop = nexusAiChat.scrollHeight;
}

function nexusProcessCommand() {
    const userMessage = nexusAiInput.value.trim();

    if (!userMessage) return;

    nexusAddMessage("YOU: " + userMessage, "user-message");

    const command = userMessage.toLowerCase();
    let response = "";

    if (command.includes("hello") || command.includes("hi")) {
        response = "Hello! I am NEXUS. How can I assist you today?";
    }

    else if (command.includes("your name")) {
        response = "I am NEXUS, your intelligent technology interface.";
    }

    else if (command.includes("help")) {
        response = "You can ask me about NEXUS, your registered devices, or available commands.";
    }

    else if (command.includes("device")) {
        response = "You currently have " + connectedDevices.length +
            " registered device(s) in this session.";
    }

    else if (command.includes("time")) {
        response = "The current time on this device is " +
            new Date().toLocaleTimeString() + ".";
    }

    else if (command.includes("date")) {
        response = "Today's date is " +
            new Date().toLocaleDateString() + ".";
    }

    else if (command.includes("who are you")) {
        response = "I am NEXUS, a technology platform prototype being developed to connect intelligent services and devices.";
    }

    else {
        response = "I received your message. My current prototype can answer a limited set of commands. More intelligence will be added through AI integration.";
    }

    nexusAddMessage("NEXUS: " + response, "system-message");

    nexusAiInput.value = "";
}

nexusAiSend.addEventListener("click", nexusProcessCommand);

nexusAiInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        nexusProcessCommand();
    }
});
renderDevices();
});