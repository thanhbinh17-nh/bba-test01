let count = 0;
function findPairsDivisibleBy17(){
    for(let i = 1; i < 101; i++){
    for(let j = i; j < 101; j++){ // Chọn số thứ hai bắt đầu từ chính i đến 100.
        // Nhờ j = i, cặp (17, 17) được tính hợp lệ.
	    // Nhờ j >= i, khi i = 16 thì j chạy từ 16 trở đi nên sẽ không quay lại ghép với 1 thành (16, 1) nữa.

        if((i + j) %17 === 0){
           let sum = i +j;
           console.log(`(${i}, ${j}) = ${sum}`);
           count++; //  Tăng thêm 1 mỗi khi tìm thấy cặp thỏa mãn 
        }
    }
    }
    console.log(`Số cặp số chia hết cho 17 là: ${count} cặp`);s
}
findPairsDivisibleBy17();