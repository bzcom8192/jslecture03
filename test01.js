const {
    data1,
    data2,
    showHey,
    sum
} = require('./dti-wow')

const test = require('./test.mjs')

console.log(data1)  // Hi
console.log(data2)  // Hello
showHey()           // Hey
console.log(sum(3, 4)) // 7
test.test01()      // Test 01