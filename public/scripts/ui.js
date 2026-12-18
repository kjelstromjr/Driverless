function updateCall() {
    displayOpen = true;
    document.getElementById("restart").style.display = "flex";
}

function closePopups() {
    document.getElementById("restart").style.display = "none";
    document.getElementById("offline").style.display = "none";
    document.getElementById("restarting").style.display = "none";
    document.getElementById("upload-popup").style.display = "none";
    document.getElementById("settings-popup").style.display = "none";
    document.getElementById("admin-popup").style.display = "none";
    document.getElementById("admin-settings-popup").style.display = "none";

    displayOpen = false;
}

function closeServerPopups() {

    if (document.getElementById("restarting").style.display !== "none" || document.getElementById("offline").style.display !== "none") {
        displayOpen = false;
    }

    document.getElementById("restarting").style.display = "none";
    document.getElementById("offline").style.display = "none";
}

function openMods() {
    displayOpen = true;
    document.getElementById("upload-popup").style.display = "flex";
}

function openSettings() {
    displayOpen = true;
    document.getElementById("settings-popup").style.display = "flex";
}

function openAdminSettings() {
    displayOpen = true;
    document.getElementById("admin-settings-popup").style.display = "flex";
}

function offline() {
    if (!offlineDisplayed) {
        displayOpen = true;
        document.getElementById("offline").style.display = "flex";
        offlineDisplayed = true;
    }
}

function uploadPage() {
    document.getElementById("upload-page").style.left = "0%";
}

function deletePage() {
    document.getElementById("delete-page").style.left = "0%";
}

function closeUploadPage() {
    document.getElementById("upload-page").style.left = "100%";
}

function closeDeletePage() {
    document.getElementById("delete-page").style.left = "110%";
}

function restarting() {
    displayOpen = true;
    document.getElementById("restarting").style.display = "flex";
    //document.getElementById("numPlayers").style.display = "none";
    //document.getElementById("numCars").style.display = "none";
    //document.getElementById("updateBtn").style.display = "none";
    //document.getElementById("playersOnline").style.display = "none";
}

function displayNodes(nodes) {
    let lines = nodes.split("\n");

    objects.push(new drawStarter());

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        let data = line.split(";");

        let type = data[0];

        for (let j = 1; j < data.length - 1; j++) {
            let point = data[j];
            point = point.split(",");

            let nextPoint = data[j + 1];
            nextPoint = nextPoint.split(",");

            if (type == "d") {
                objects.push(new Line(parseInt(point[0]), parseInt(point[1]), parseInt(nextPoint[0]), parseInt(nextPoint[1]), "hsl(0, 0%, 40%)"));
            } else if (type == "m") {
                objects.push(new Line(parseInt(point[0]), parseInt(point[1]), parseInt(nextPoint[0]), parseInt(nextPoint[1]), "hsl(0, 0%, 20%)"));
            } else {
                err(`Unknown data type "${type}" found in map file`);
                console.log("Unknown type");
            }
        }
    }

    objects.push(new drawEnder());
}

function displayPlayers() {
    let data = playerData;

    if (data === undefined) {
        return;
    }

    let online = [];
    offlineDisplayed = false;

    for (let i = 0; i < data.length; i++) {
        try {
            let car = data[i];
            let user = car[0];
            let id = car[1][0];
            let x = car[2].pos[0];
            let y = car[2].pos[1];

            if (!playersDisplayed) {
                let player = new Player(x, y, user, id);

                objects.push(player);
                players.push(player);
            }

            if (!online.includes(user)) {
                online.push(user);
            }
        } catch (e) {
            
        }
    }

    playersDisplayed = true;

    // document.getElementById("players-online").textContent = online.length + " / " + maxPlayers;
}

function startDelete() {
    let toBeDeleted = [];
    let modsToCheck = document.getElementById("delete-page").getElementsByClassName("option-select");

    for (let i = 0; i < modsToCheck.length; i++) {
        let mod = modsToCheck[i];
        let input = mod.getElementsByTagName("input")[0];
        if (input.checked) {
            toBeDeleted.push(input.name.split("-")[1]);
        }
    }

    deleteMods(toBeDeleted);
}

function restore() {
    if (!restoreClicked) {
        restoreClicked = true;
        document.getElementById("restoreButton").classList = "stopbutton";
        document.getElementById("restoreButton").textContent = "Are you sure?";
        let timer = window.setTimeout(() => {
            restoreClicked = false;
            document.getElementById("restoreButton").classList = "defaultbutton";
            document.getElementById("restoreButton").textContent = "Restore Default Settings";
        }, 5000);
    } else {
        restoreClicked = false;
        document.getElementById("restoreButton").classList = "defaultbutton";
        document.getElementById("restoreButton").textContent = "Restore Default Settings";

        document.getElementById("color").value = "#3131e3";
        changeColor();

        document.getElementById("sleep").checked = true;
        localStorage.setItem("sleep", true);

        document.getElementById("reloadOnUpdate").checked = true;
        localStorage.setItem("reloadOnUpdate", true);
    }
}

function updateChanged(setting) {
    document.getElementById("allowedUpdateButton").disabled = false;

    if (currentAllowed.indexOf(setting) >= 0) {
        currentAllowed = currentAllowed.filter(v => v !== setting);
    } else {
        currentAllowed.push(setting);
    }
}

function closePopup() {
    document.getElementsByClassName("right-popup")[0].style.display = "none";
    document.getElementById("menu-selector").style.display = "none";
    let menuItems = document.getElementsByClassName("menu-item");

    for (let i = 0; i < menuItems.length; i++) {
       menuItems[i].style.color = "#aaaaaa";
    }

    popupSelected = "";
}

let popupSelected = "";

function openPopup(item, element) {
    popupSelected = item;
    let selector = document.getElementById("menu-selector");
    selector.style.display = "block";

    let menuItems = document.getElementsByClassName("menu-item");

    for (let i = 0; i < menuItems.length; i++) {
        let title = menuItems[i].getElementsByTagName("span")[0].textContent.toLowerCase();
        if (title === popupSelected) {
            menuItems[i].style.backgroundColor = "#00000000";
            menuItems[i].style.color = "white";
        } else {
            menuItems[i].style.color = "#aaaaaa";
        }
    }

    let elementRect = element.getBoundingClientRect();
    let parentRect = element.parentElement.getBoundingClientRect();

    let x = elementRect.left - parentRect.left;
    let width = elementRect.width;

    selector.style.left = `${x}px`;
    selector.style.width = `${width}px`;


    if (item === "players") {
        
    } else if (item === "server") {
        document.getElementById("popup-title").children[0].innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-gear" viewBox="0 0 16 16">
              <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0"/>
              <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z"/>
            </svg>
            <span>Server</span>
        `;

        document.getElementById("popup-content").innerHTML = `
            <div id="server-settings" class="options">
                <div class="text-input body3" id="map">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-map" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M15.817.113A.5.5 0 0 1 16 .5v14a.5.5 0 0 1-.402.49l-5 1a.5.5 0 0 1-.196 0L5.5 15.01l-4.902.98A.5.5 0 0 1 0 15.5v-14a.5.5 0 0 1 .402-.49l5-1a.5.5 0 0 1 .196 0L10.5.99l4.902-.98a.5.5 0 0 1 .415.103M10 1.91l-4-.8v12.98l4 .8zm1 12.98 4-.8V1.11l-4 .8zm-6-.8V1.11l-4 .8v12.98z"/>
                    </svg>
                     <select id="maps">
                        <option value="undefines">maps not loaded</option>
                     </select>
                </div>
                <button id="offsetButton" class="defaultbutton" onclick="offsetMap()">Set Map Offset</button>
                <div class="text-input body3" id="numPlayers">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
                        <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                    </svg>
                    <input id="players" type="number" value="8">
                </div>
                <div class="text-input body3" id="numCars">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-car-front-fill" viewBox="0 0 16 16">
                        <path d="M2.52 3.515A2.5 2.5 0 0 1 4.82 2h6.362c1 0 1.904.596 2.298 1.515l.792 1.848c.075.175.21.319.38.404.5.25.855.715.965 1.262l.335 1.679q.05.242.049.49v.413c0 .814-.39 1.543-1 1.997V13.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1.338c-1.292.048-2.745.088-4 .088s-2.708-.04-4-.088V13.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1.892c-.61-.454-1-1.183-1-1.997v-.413a2.5 2.5 0 0 1 .049-.49l.335-1.68c.11-.546.465-1.012.964-1.261a.8.8 0 0 0 .381-.404l.792-1.848ZM3 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2m10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2M6 8a1 1 0 0 0 0 2h4a1 1 0 1 0 0-2zM2.906 5.189a.51.51 0 0 0 .497.731c.91-.073 3.35-.17 4.597-.17s3.688.097 4.597.17a.51.51 0 0 0 .497-.731l-.956-1.913A.5.5 0 0 0 11.691 3H4.309a.5.5 0 0 0-.447.276L2.906 5.19Z"/>
                    </svg>
                    <input id="cars" type="number" value="10">
                </div>
                <div class="text-input body3" id="name">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-tag" viewBox="0 0 16 16">
                        <path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0"/>
                        <path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1m0 5.586 7 7L13.586 9l-7-7H2z"/>
                    </svg>
                    <input id="serverName" type="text" value="BeamMP Server">
                </div>
                <div class="text-input body3" id="description">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-text" viewBox="0 0 16 16">
                        <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z"/>
                        <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"/>
                    </svg>
                    <input id="serverDescription" type="text" value="A server">
                </div>
                <div class="text-input body3" id="visibility">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-globe" viewBox="0 0 16 16">
                        <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z"/>
                    </svg>
                     <select id="visibility-options">
                        <option value="private">Private</option>
                        <option value="public">Public</option>
                     </select>
                </div>
                <button id="updateBtn" class="actionbutton" onclick="updateCall()">Update</button>
            </div>
        `;

        window.setTimeout(() => {
            getSetup();
            allowed();
        }, 100);
    } else if (item === "mods") {
        document.getElementById("popup-title").children[0].innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-seam" viewBox="0 0 16 16">
              <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z"/>
            </svg>
            <span>Mods</span>
        `;

        document.getElementById("popup-content").innerHTML = `
            <div class="page-link body3" onclick="uploadPage()">
                <div class="horizontalGrid">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cloud-arrow-up-fill" viewBox="0 0 16 16">
                        <path d="M8 2a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 6.095 0 7.555 0 9.318 0 11.366 1.708 13 3.781 13h8.906C14.502 13 16 11.57 16 9.773c0-1.636-1.242-2.969-2.834-3.194C12.923 3.999 10.69 2 8 2m2.354 5.146a.5.5 0 0 1-.708.708L8.5 6.707V10.5a.5.5 0 0 1-1 0V6.707L6.354 7.854a.5.5 0 1 1-.708-.708l2-2a.5.5 0 0 1 .708 0z"/>
                    </svg>
                    <span>Upload Mods</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-right" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
                </svg>
            </div>
            <div class="page-link body3" onclick="deletePage()">
                <div class="horizontalGrid">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
                      <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
                    </svg>
                    <span>Delete Mods</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-right" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
                </svg>
            </div>
            <br>
            <span class="listHeader">Installed Mods</span>

            <button id="modsUpdateBtn" class="actionbutton" onclick="changeMods()" disabled>Update</button>
        `;

        getMods();
    } else if (item === "settings") {
        document.getElementById("popup-title").children[0].innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-sliders2" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M10.5 1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V4H1.5a.5.5 0 0 1 0-1H10V1.5a.5.5 0 0 1 .5-.5M12 3.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m-6.5 2A.5.5 0 0 1 6 6v1.5h8.5a.5.5 0 0 1 0 1H6V10a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5M1 8a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2A.5.5 0 0 1 1 8m9.5 2a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V13H1.5a.5.5 0 0 1 0-1H10v-1.5a.5.5 0 0 1 .5-.5m1.5 2.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5"/>
            </svg>
            <span>Settings</span>
        `;

        document.getElementById("popup-content").innerHTML = `
            <div class="option body3">
                <span>Main Color</span>
                <input type="color" name="color" id="color" value="#3131e3" oninput="changeColor()">
            </div>

            <div class="option body3">
                <span>Prevent Device From Sleeping</span>
                <label class="switch" onmouseup="changeSleep()">
                    <input type="checkbox" name="sleep" id="sleep" checked>
                    <div class="slider"></div>
                </label>
            </div>

            <div class="option body3">
                <span>Reload On Server Change</span>
                <label class="switch" onmouseup="changeReload()">
                    <input type="checkbox" name="reloadOnUpdate" id="reloadOnUpdate" checked>
                    <div class="slider"></div>
                </label>
            </div>

            <span style="width: 100%">Default Window</span>
            <div class="text-input body3" style="width: 100%">
                 <select id="defaultWindow" style="width: 100%" onchange="updateDefaultWindow()">
                    <option value="none">None</option>
                    <option value="server">Server</option>
                    <option value="mods">Mods</option>
                    <option value="settings">Settings</option>
                 </select>
            </div>

            <br>

            <button id="restoreButton" class="defaultbutton" onclick="restore()">Restore Default Settings</button>
        `;

        if (localStorage.getItem("color") === null) {
            document.getElementById("color").value = "#3131e3";
        } else {
            document.getElementById("color").value = localStorage.getItem("color");
            actionColor = localStorage.getItem("color");
            document.documentElement.style.setProperty("--action-hover", decreaseHexColor(localStorage.getItem("color"), 10, 10, 54));
        }

        if ((localStorage.getItem("sleep") === "true" || localStorage.getItem("sleep") === null) && ('wakeLock' in navigator)) {
            document.getElementById("sleep").checked = true;
            wakeLocked = true;
            requestWakeLock();
        } else if (!('wakeLock' in navigator)) {
            document.getElementById("sleep").disabled = true;
            document.getElementById("sleep").checked = false;
        } else {
            document.getElementById("sleep").checked = false;
            wakeLocked = false;
        }

        if (localStorage.getItem("reloadOnUpdate") === "true" || localStorage.getItem("reloadOnUpdate") === null) {
            document.getElementById("reloadOnUpdate").checked = true;
            reloadOnUpdate = true;
        } else {
            document.getElementById("reloadOnUpdate").checked = false;
            reloadOnUpdate = false;
        }

        if (localStorage.getItem("defaultWindow") !== null) {
            document.getElementById("defaultWindow").value = localStorage.getItem("defaultWindow");
        }
    } else if (item === "admin") {
        document.getElementById("popup-title").children[0].innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-gear" viewBox="0 0 16 16">
              <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m.256 7a4.5 4.5 0 0 1-.229-1.004H3c.001-.246.154-.986.832-1.664C4.484 10.68 5.711 10 8 10q.39 0 .74.025c.226-.341.496-.65.804-.918Q8.844 9.002 8 9c-5 0-6 3-6 4s1 1 1 1zm3.63-4.54c.18-.613 1.048-.613 1.229 0l.043.148a.64.64 0 0 0 .921.382l.136-.074c.561-.306 1.175.308.87.869l-.075.136a.64.64 0 0 0 .382.92l.149.045c.612.18.612 1.048 0 1.229l-.15.043a.64.64 0 0 0-.38.921l.074.136c.305.561-.309 1.175-.87.87l-.136-.075a.64.64 0 0 0-.92.382l-.045.149c-.18.612-1.048.612-1.229 0l-.043-.15a.64.64 0 0 0-.921-.38l-.136.074c-.561.305-1.175-.309-.87-.87l.075-.136a.64.64 0 0 0-.382-.92l-.148-.045c-.613-.18-.613-1.048 0-1.229l.148-.043a.64.64 0 0 0 .382-.921l-.074-.136c-.306-.561.308-1.175.869-.87l.136.075a.64.64 0 0 0 .92-.382zM14 12.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0"/>
            </svg>
            <span>Admin</span>
        `;

        document.getElementById("popup-content").innerHTML = `            
            <div class="option body3">
                <span>Mods</span>
                <label class="switch" onmouseup="updateChanged('mods')">
                    <input type="checkbox" name="modsSwitch" id="modsSwitch">
                    <div class="slider"></div>
                </label>
            </div>
            <div class="option body3">
                <span>Map</span>
                <label class="switch" onmouseup="updateChanged('map')">
                    <input type="checkbox" name="mapSwitch" id="mapSwitch">
                    <div class="slider"></div>
                </label>
            </div>
            <div class="option body3">
                <span>Players</span>
                <label class="switch" onmouseup="updateChanged('numPlayers')">
                    <input type="checkbox" name="numPlayersSwitch" id="numPlayersSwitch">
                    <div class="slider"></div>
                </label>
            </div>
            <div class="option body3">
                <span>Vehicles</span>
                <label class="switch" onmouseup="updateChanged('numCars')">
                    <input type="checkbox" name="numCarsSwitch" id="numCarsSwitch">
                    <div class="slider"></div>
                </label>
            </div>
            <div class="option body3">
                <span>Server Name</span>
                <label class="switch" onmouseup="updateChanged('name')">
                    <input type="checkbox" name="nameSwitch" id="nameSwitch">
                    <div class="slider"></div>
                </label>
            </div>
            <div class="option body3">
                <span>Description</span>
                <label class="switch" onmouseup="updateChanged('description')">
                    <input type="checkbox" name="descriptionSwtich" id="descriptionSwtich">
                    <div class="slider"></div>
                </label>
            </div>
            <div class="option body3">
                <span>Visibility</span>
                <label class="switch" onmouseup="updateChanged('visibility')">
                    <input type="checkbox" name="visibilitySwitch" id="visibilitySwitch">
                    <div class="slider"></div>
                </label>
            </div>

            <button id="allowedUpdateButton" class="actionbutton" onclick="setAllowed()" disabled>Update</button>
        `;

        allowed();
    }

    document.getElementsByClassName("right-popup")[0].style.display = "block";
}

function setMenuHover() {
    let menuItems = document.getElementsByClassName("menu-item");

    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].addEventListener("mouseenter", () => {
            let title = menuItems[i].getElementsByTagName("span")[0].textContent.toLowerCase();

            if (title !== popupSelected) {
                menuItems[i].style.backgroundColor = "var(--body3)";
                menuItems[i].style.color = "white";
            }
        });

        menuItems[i].addEventListener("mouseleave", () => {
            menuItems[i].style.backgroundColor = "#00000000";
            menuItems[i].style.color = "#aaaaaa";
            let title = menuItems[i].getElementsByTagName("span")[0].textContent.toLowerCase();

            if (title === popupSelected) {
                menuItems[i].style.color = "white";
            }
        });
    }
}

setMenuHover();


function updateDefaultWindow() {
    defaultWindow(document.getElementById("defaultWindow").value);
}

function daySlider() {
    let sliderTime = document.getElementById("daySlider").value;
    if (sliderTime > 50) {
        sliderTime = rangeConversion(sliderTime, 51, 100, 50, 0);
    }
    updateSun(sliderTime);
    updateSky(sliderTime);
}

function updateSun(sliderTime) {
    let right = rangeConversion(sliderTime, 50, 0, 10, 175);
    let top = rangeConversion(sliderTime, 50, 0, 10, 50);
    let r, g, b;

    if (sliderTime >= 25) {
        // rgb(255, 247, 0)
        //rgb(255, 153, 102)

        r = 255;
        g = rangeConversion(sliderTime, 50, 25, 247, 153);
        b = rangeConversion(sliderTime, 50, 25, 0, 102);
    } else {
        // rgb(5, 6, 26)

        r = rangeConversion(sliderTime, 25, 0, 255, 5);
        g = rangeConversion(sliderTime, 25, 0, 153, 6);
        b = rangeConversion(sliderTime, 25, 0, 102, 26);
    }

    let sun = document.getElementById("sun");
    sun.style.right = `${right}px`;
    sun.style.top = `${top}px`;

    document.documentElement.style.setProperty("--sun", `rgb(${r}, ${g}, ${b})`);
}

function updateSky(sliderTime) {
    let tr, tg, tb, br, bg, bb;

    if (sliderTime >= 25) {
        // rgb(80, 195, 247)
        // rgb(28, 6, 51)

        tr = rangeConversion(sliderTime, 50, 25, 80, 28);
        tg = rangeConversion(sliderTime, 50, 25, 195, 6);
        tb = rangeConversion(sliderTime, 50, 25, 247, 51);

        // rgb(134, 206, 235)
        // rgb(231, 114, 42)

        br = rangeConversion(sliderTime, 50, 25, 134, 231);
        bg = rangeConversion(sliderTime, 50, 25, 206, 114);
        bb = rangeConversion(sliderTime, 50, 25, 235, 42);
    } else {
        // rgb(5, 6, 26)

        tr = rangeConversion(sliderTime, 25, 0, 28, 5);
        tg = 6;
        tb = rangeConversion(sliderTime, 25, 0, 51, 26);

        br = rangeConversion(sliderTime, 25, 0, 231, 5);
        bg = rangeConversion(sliderTime, 25, 0, 114, 6);
        bb = rangeConversion(sliderTime, 25, 0, 42, 26);
    }

    document.getElementById("sky").style.setProperty("--sky-top", `rgb(${tr}, ${tg}, ${tb})`);
    document.getElementById("sky").style.setProperty("--sky-bottom", `rgb(${br}, ${bg}, ${bb})`);
}

function cloudSlider() {
    // let count = document.getElementById("cloudSlider").value / 2;
    // document.getElementById("sky").innerHTML = `<div id="sun"></div>`;

    // for (let i = 0; i < count; i++) {
    //     window.setTimeout(addCloud, Math.random() * 10000 + 500);
    // }

    document.getElementById("clouds").style.opacity = document.getElementById("cloudSlider").value / 150
}

cloudSlider();

function addCloud() {
    let cloud = document.createElement('div');
    cloud.classList = "cloud";
    cloud.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-cloud-fill" viewBox="0 0 16 16">
            <path d="M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579C14.758 6.804 16 8.137 16 9.773 16 11.569 14.502 13 12.687 13H3.781C1.708 13 0 11.366 0 9.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383"/>
        </svg>
    `;
    cloud.style.top = `${Math.round(Math.random() * 80)}px`;
    document.getElementById("sky").appendChild(cloud);
}

function err(thing) {
    let m = document.getElementById("message");
    if (m.innerHTML !== `<div style="color: darkred;background-color: rgb(255, 125, 125);">${thing}</div>`) {
        m.innerHTML = `<div style="color: darkred;background-color: rgb(255, 125, 125);">${thing}</div>`;
        window.setTimeout(() => {
            m.innerHTML = ``;
        }, 4000);
    }
}

function message(thing) {
    let m = document.getElementById("message");
    if (m.innerHTML !== `<div>${thing}</div>`) {
        m.innerHTML = `<div>${thing}</div>`;
        window.setTimeout(() => {
            m.innerHTML = ``;
        }, 4000);
    }
}