let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E"
];
let playerJerseyNumbers = [10, 7, 8, 9, 11];


function printTeam() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < playerIds.length; i++) {
        console.log((i + 1) + ". " + playerIds[i] + " - " + playerNames[i] + " - Số áo: " + playerJerseyNumbers[i]);
    }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === playerId) {
            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;
            return true;
        }
    }
    return false;
}
printTeam();

let idUpdate = prompt("Nhập mã cầu thủ muốn cập nhật (Bắt đầu từ P001):");
let found = false;

for (let i = 0; i < playerIds.length; i++) {
    if (playerIds[i] === idUpdate) {
        let newName = prompt("Nhập tên mới cho cầu thủ:");
        let newJersey = +prompt("Nhập số áo mới (1 - 99):");
        let result = updatePlayerNameAndJersey(idUpdate, newName, newJersey);

        if (result) {
            alert("Cập nhật thành công!");
            printTeam();
        }
        found = true;
        break;
    }
}

if (!found) {
    alert("Không tìm thấy cầu thủ với mã này!");
}
