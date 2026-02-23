let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function printTeamRoster() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        console.log(
            (i + 1) + ". " + count[0] + " | " + count[1] + " | " + count[2]);
    }
}
printTeamRoster();

function countPlayerByPosition(players) {
    let result = {};

    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        let position = count[2];

        if (result[position] === undefined) {
            result[position] = 1;
        } else {
            result[position]++;
        }
    }

    return result;
}
console.log("Số lượng cầu thủ theo vị trí:");
console.log(countPlayerByPosition(players));

function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        if (count[2] === "Thủ môn") {
            return true;
        }
    }
    return false;
}
console.log("Đội có thủ môn không???????????????????????????????????");
console.log(hasGoalkeeper());
