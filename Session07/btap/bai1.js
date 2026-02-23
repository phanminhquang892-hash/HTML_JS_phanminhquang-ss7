let playIds = [];
let playPositions = [];

function positionName(choice) {
    switch(choice) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return "Không xác định";
    }
}

let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng ");


for(let i = 0; i < n; i++){
    alert(`Nhập cầu thủ ${i + 1}`);
let id;
let position;

do{
    id =prompt("Mã cầu thủ: ");
    position = false;
    
    for( let j =0; j < playIds.length; j++){
        if(playIds[j] === id){
            position = true;
            alert("Mã cầu thủ đã tồn tại, vui lòng nhập lại");
            break;
        }
    }
}while(position);
playIds.push(id);

let choice;

do{
    choice = +prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): ");
}while(choice < 1 || choice > 4);
playPositions.push(positionName(choice));
}

function printTeam(){
    console.log(`Đội bóng hiện tại (${playIds.length} cầu thủ):`);
    for(let i = 0; i < playIds.length; i++){
        console.log(`${i + 1}. ${playIds[i]} - ${playPositions[i]}`);
    }
}

function findIndex(position){
    let indexs = [];
    for( let i = 0; i < playPositions.length; i++){
        if(playPositions[i] === position){
            indexs.push(i);
        }
    }
    return indexs;
}

printTeam();

let count = +prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo)  : ");

let indexName = positionName(count);
let indexResult = findIndex(indexName);

console.log(`Số cầu thủ ở vị trí ${indexName}: ${indexResult.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${indexName}: ${indexResult}`);