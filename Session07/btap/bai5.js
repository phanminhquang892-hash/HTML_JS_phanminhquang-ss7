let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function getAllPositions() {
    let positions = [];
    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        let position = count[2];

        if (!positions.includes(position)) {
            positions.push(position);
        }
    }

    return positions;
}
console.log("Các vị trí trong đội:" + getAllPositions());

function findPlayersWithLongestName() {
    let longestName = "";

    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        let name = count[1];

        if (name.length > longestName.length) {
            longestName = name;
        }
    }

    return longestName;
}
console.log("Cầu thủ có tên dài nhất:"+ findPlayersWithLongestName());

function countPlayersStartingWithLetter(letter) {
    let count = 0;
    let startLetter = letter.toLowerCase();

    for (let i = 0; i < players.length; i++) {
        let count = players[i].split("-");
        let name = count[1].toLowerCase();

        if (name.startsWith(startLetter)) {
            count++;
        }
    }

    return count;
}
console.log("Số cầu thủ có tên bắt đầu bằng chữ 'N': " + countPlayersStartingWithLetter("N"));

