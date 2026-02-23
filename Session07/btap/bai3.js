let players = [];
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng");

for (let i = 0; i < n; i++) {
    alert("Nhập cầu thủ " + (i + 1));

    let id;
    let update ;
    do {
        id = prompt("Nhập mã cầu thủ:");
        update = false;

        for (let j = 0; j < players.length; j++) {
            let parts = players[j].split("-");
            if (parts[0] === id) {
                update = true;
                alert("Mã cầu thủ đã tồn tại, nhập lại!");
                break;
            }
        }
    } while (update);


    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
    } while (name === "");

    let posChoice;
    do {
        posChoice = +prompt(
            "Nhập vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"
        );
    } while (posChoice < 1 || posChoice > 4);

    let positionName = positions[posChoice - 1];

    players.push(id + "-" + name + "-" + positionName);
}

function  printTeamRoste() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        console.log(
            (i + 1) + ". Mã: " + count[0] +" | Tên: " + count[1] + " | Vị trí: " + count[2]
        );
    }
}
function pushPlayer(name, position) {
    players.push(name + "-" + position);
}

printTeamRoste();
pushPlayer();
