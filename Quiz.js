 module.exports = getMonthName;
const monthArr = ["January","February","March","April","May","June","July","August","September","October","November","December"]

function getMonthName (number) {
 if ( number === 1){
    return monthArr[0]
 }else if ( number === 2){
    return monthArr[1]
 }else if ( number === 3){
    return monthArr[2]
 }else if ( number === 4){
    return monthArr[3]
 }else if ( number === 5){
    return monthArr[4]
 }else if ( number === 6){
    return monthArr[5]
 }else if ( number === 7){
    return monthArr[6]
 }else if ( number === 8){
    return monthArr[7]
 }else if ( number === 9){
    return monthArr[8]
 }else if ( number === 10){
    return monthArr[9]
 }else if ( number === 11){
    return monthArr[10]
 }else if ( number === 12){
    return monthArr[11]
 } else {
    return "Invalid Month"
 }
 } 

 console.log(getMonthName(1));
