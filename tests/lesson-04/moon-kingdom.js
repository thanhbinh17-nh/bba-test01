// // BÀI 1
// const characters = [
//     {name: 'Nhat', level: 10, health: 900},
//     {name: 'Hoang', level: 9, health: 1000},
//     {name: 'Dieu', level: 9.5, health: 600},
//     {name: 'Lam', level: 8.5, health: 333},
//     {name: 'May', level: 8, health: 200},
//     {name: 'Ha', level: 10, health: 250},
// ];

// let charactersPowerUp = characters.map((i) => {
//     return{ // không dùng console.log() vì nó chỉ hiển thị dữ liệu ra màn hình cho bạn xem, còn return mới thực sự đưa dữ liệu đó vào mảng mới để chương trình dùng tiếp ở các bước sau.
//     name: i.name.toUpperCase(),
//     level: i.level*2,
//     health: i.health*3
//     }
// }
// );
// console.log(charactersPowerUp);

// // **NOTE: Sự khác biệt console.log và return**
// //- console.log() chỉ hiển thị dữ liệu ra màn hình cho bạn xem, còn return mới thực sự đưa dữ liệu đó vào mảng mới để chương trình dùng tiếp ở các bước sau

// //- Trong hàm MAP: Khi tạo mảng mới bằng cách tìm dữ liệu thỏa mãn ở mảng ban đầu: 
// //• console.log() (Chỉ để nhìn): Giống như việc chụp ảnh một món đồ rồi chiếu lên màn hình. Người xem thấy món đồ đó, nhưng thực tế trong mảng mới vẫn trống rỗng (undefined).
// //• return (Đóng gói kết quả): Giống như việc đặt món đồ đã tìm thấy vào chiếc hộp mới. Nhờ có return, hàm map() mới nhận được Object đã biến đổi và lưu vào mảng mới.
// //- Dùng return bên trong map() để tạo ra mảng dữ liệu hoàn chỉnh trước, sau đó mới dùng console.log() ở bên ngoài để kiểm tra cả mảng đó


// let possibleWinners = charactersPowerUp.filter((i)=> i.health > 1000);
// console.log(possibleWinners);

// BÀI 2
const players = [
    {name: 'Mario', score: 1900},
    {name: 'LaMi', score: 2000},
    {name: 'Yenie', score: 2700},
    {name: 'Sunmi', score: 7172},
    {name: 'Dinia', score: 5062},
    {name: 'HanDi', score: 6620},
];

function printLeaderboard(players){
const sortPlayers = players.sort((a, b) => b.score - a.score)
console.log(sortPlayers);

// index là số thứ tự vị trí của phần tử hiện tại trong mảng, luôn bắt đầu đếm từ 0. 
// Khi dùng các hàm lặp như forEach hay map, JavaScript tự động cung cấp index ở tham số thứ hai để bạn biết mình đang đứng ở phần tử thứ mấy.
//Lưu ý: Tên biến index bạn có thể đặt tùy ý như i hoặc idx, miễn là nó nằm ở vị trí tham số thứ 2 trong hàm: forEach(function(value, index))


const medals = ["🥇", "🥈", "🥉"];
sortPlayers.forEach(function(value, index){ // duyệt qua từng object trong mảng. Ở mỗi lượt, hàm forEach sẽ trả về 2 thông tin: value: Thông tin người chơi ở lượt hiện tại (vd lượt đầu tiên là { name: "Mario", score: 1900 }).index: Là stt đếm từ 0).
    
    const rank = index + 1; // vì index bắt đầu từ 0 nhưng xếp hạng phải bắt đầu từ 1
    if(index < 3){   //3 người đứng đầu nằm ở vị trí index 0, 1, 2
       
        console.log(`${medals[index]} ${rank}. ${value.name} - ${value.score}`);
        // ${medals[index]}:Lấy icon huy chương ở vị trí index trong mảng medals.
        // Vì qui tắc của mảng là đánh stt từ 0 nên mảng medals cũng có index 0,1,2, 
        // nên khi truyền thẳng index vào medals[index], người hạng nhất (index = 0) tự động khớp với medals[0], người hạng nhì (index = 1) khớp với medals[1].

    } else {
      console.log(`${rank}. ${value.name} - ${value.score}`);
    }
}
)
}
printLeaderboard(players);