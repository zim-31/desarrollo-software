let arr = [1,2,3,4,5,6,7,8,9]

// recorriendo arreglo

for(let i = 0;i<arr.length;i++){
    console.log("recorriendo con for normal:",arr[i])
}

for(let num of arr){
    console.log("recorriendo con for of:",num)
}

["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
  console.log(`${item} is at index ${index} in ${array}`);
});