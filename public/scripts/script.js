const rootStyles = getComputedStyle(document.documentElement);
let actionColor = rootStyles.getPropertyValue('--action').trim();

let offlineDisplayed = false;

let playerData = [];

let debug = false;

let currentMap = "";
let maxPlayers = -1;
let maxCars = -1;

let dataGetter;

let activated = [];
let deactivated = [];

let restoreClicked = false;

let wakeLock;
let wakeLocked = true;

let reloadOnUpdate = true;

let default_window = "";

let version = 0;

let currentAllowed;

let offsetX = 500;
let offsetY = 500;

let playersDisplayed = false;

let mapOffset;

let uploadingPhrases = ["Accessing mainframe", "Downloading consciousness", "Uploading the virus", "Deactivating HAL", "Booting up JARVIS", "Loading program", "Transmitting coordinates", "Executing order 66", "Initiating launch sequence", "Reactor meltdown in T-minus", "Re-routing power", "Preparing for re-entry", "Activating override protocols", "Opening pod bay doors", "Scanning for threats", "Mapping the genome", "Rebuilding the system", "Launching the nukes", "Critical failure imminent", "Diverting all energy to engines", "Decrypting the files", "Bypassing encryption", "Uploading ghost protocol", "Syncing data stream", "Rebuilding neural pathways", "Activating autonomous protocols", "Running diagnostics", "Engaging stealth mode", "AI directive in progress", "Aligning trajectory", "Initiating hyperspace jump", "Docking sequence initiated", "Launching the drone", "Flooding the core chamber"];

objects.push(new Updater());

// Call the function to load the file when the script runs
loadFile();

getSetup();

allowed();

let menuItems = document.getElementsByClassName("menu-item");
let w = localStorage.getItem("defaultWindow");

for (let i = 0; i < menuItems.length; i++) {
    let name = menuItems[i].getElementsByTagName("span")[0].textContent.toLowerCase();

    if (name === w) {
        window.setTimeout(() => {
            openPopup(name, menuItems[i]);
        }, 100);
    }
}

const isSecure = window.location.protocol === 'https:';
let socket;

if (isSecure) {
    socket = new WebSocket(`wss://${window.location.host}`);
} else {
    socket = new WebSocket(`ws://${window.location.host}`);
}

socket.onopen = () => {
    console.log("Connected");
};

socket.onmessage = (event) => {
    let json = JSON.parse(event.data);
    playerData = json.playerData;

    if (json.from === "server" && json.version !== version) {
        if (version < 1) {
            version = json.version;
        } else {
            if (reloadOnUpdate && !uploading) {
                window.location.reload();
            }
        }
    }

    clearPlayers();
};

socket.onclose = () => {
    console.log("Disconnected");
};

if (!debug) {
    // Uncomment this if you want to use HTTP for the player data
    // dataGetter = window.setInterval(() => {
    //     getData();
    // }, 100);
}

// Re-request wake lock when the page becomes visible again
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    requestWakeLock();
  }
});

document.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.altKey && e.key.toLowerCase() === "a") {
        displayOpen = true;
        document.getElementById("admin-popup").style.display = "flex";
        window.setTimeout(() => {
            document.getElementById("adminPassword").focus();
        }, 100);
    }
});