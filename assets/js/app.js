
const cl = console.log;


// 1. Print each element of [1,2,3]. → Output: 1 2 3
let arr1 = [1,2,3];
for (let i = 0; i < arr1.Length; i++){
	result += arr1[i] + " ";
}
cl(arr1);
document.getElementById("demo1").innerHTML = arr1;


// 2. Count elements in [10,20,30,40]. → Output: 4
let arr2 = [10,20,30,40];
var result2 = arr2.length;
cl(result2);
document.getElementById("demo2").innerHTML = result2;


// 3. Sum elements of [5,5,5]. → Output: 15
let arr3 = [5,5,5];
let sum =0;
for (let i = 0; i < arr3.length; i++){
	sum += (arr3[i]);
}
cl(sum);
document.getElementById("demo3").innerHTML = sum;


// 4. Create string from ['a','b','c']. → Output: "abc"
let arr4 = ['a','b','c'];
let newStr = arr4.join("");
cl(newStr);
document.getElementById("demo4").innerHTML = newStr;


// 5. Print indexes of [7,8,9]. → Output: 0 1 2
let arr5 = [7,8,9];
result3 ="";
for (let i = 0; i<arr5.length; i++){
	result3 += i + " ";
}
cl(result3);
document.getElementById("demo5").innerHTML = result3;



// 6. Print index-value pairs for [10,20]. → Output: 0:10, 1:20
let arr6 = [10,20];
let result4 ="";
for (let i = 0; i < arr6.length; i++){
	result4 += i + ":"+ arr6[i];
	if (i <arr6.length - 1){
		result4 += ", "
	}
}
cl(result4);
document.getElementById("demo6").innerHTML = result4;

// 7. Count even numbers in [2,3,4,5]. → Output: 2
let arr7 =[2,3,4,5];
let count ="";
for (let i = 0; i < arr7.length; i++){
		if (arr7[i] % 2 ===0 ){
			count++;
		}
}
cl(count);
document.getElementById("demo7").innerHTML = count;


// 8. Count odd numbers in [11,12,13]. → Output: 2
let arr8 =[11,12,13];
let count1 ="";
for (let i = 0; i <arr8.length; i++){
	if (arr8[i] %2 !== 0){
		count1++;
	}
}
cl(count1);
document.getElementById("demo8").innerHTML = count1;


// 9. Get max from [1,4,2]. → Output: 4
let arr9 =[1,4,2];
let max= Math.max(...arr9);
cl(max);
document.getElementById("demo9").innerHTML = max;


// 10. Get min from [9,1,6]. → Output: 1
let arr10 = [9,1,6];
let min = Math.min(...arr10);
cl(min);
document.getElementById("demo10").innerHTML = min;

// 11. Multiply all in [2,2,2]. → Output: 8
let arr11 = [2,2,2];
let product = 1;
for (let i = 0; i < arr11.length; i++){
	product *=(arr11[i]);
}
cl(product);
document.getElementById("demo11").innerHTML = product;


// 12. Sum of first 3 elements [2,4,6,8]. → Output: 12
let arr12 = [2,4,6,8];
let sum1 = 0;
for (let i = 0; i < 3; i++){
	sum1 += arr11[i];
}
cl(sum1);
document.getElementById("demo12").innerHTML = sum1;

// 13. Print last element [1,2,3,4]. → Output: 4
let arr13 = [1,2,3,4]
let result5 = arr13 [arr13.length-1];
cl(result5);
document.getElementById("demo13").innerHTML = sum1;


// 14. Count numbers > 5 in [3,7,9,1]. → Output: 2
let arr14 = [3,7,9,1];
let count2 = 0;
for (i = 0; i < arr14.length; i++){
	if (arr14[i] > 5){
		count2++
		}
		
}
cl(count2);
document.getElementById("demo14").innerHTML = count2;

// 15. Print reversed elements [1,2,3]. → Output: 3 2 1
let arr15 = [1,2,3];
let result6 = arr15.reverse();
cl(result6);
document.getElementById("demo15").innerHTML = result6;


// 16. Count zeros in [0,1,0,2]. → Output: 2
let arr16 =[0,1,0,2];
let count3 = 0;
for (i = 0; i < arr16.length; i++){
	if (arr16[i] < 1){
		count3++
	}
}
cl(count3);
document.getElementById("demo16").innerHTML = count3;

// 17. Find average [10,20,30]. → Output: 20
let arr17= [10,20,30];
let sum2 = 0;
let average = "";
for (let i = 0; i < arr17.length; i++){
	sum2 += arr17[i];
	average = sum2 / arr17.length;
}
cl(average)
document.getElementById("demo17").innerHTML = average;

// 18. Concatenate integers [1,2,3]. → Output: "123"
let arr18 = [1,2,3];
let result7 = arr18.join("");
cl(result7);
document.getElementById("demo18").innerHTML = result7;


// 19. Print only negative nums [-1,2,-3]. → Output: -1 -3
let arr19 = [-1,2,-3];
let nums ="";
for (let i = 0; i < arr19.length; i++){
	if (arr19[i] < 1){
		nums += arr19[i] + " ";
	}
}
cl(nums);
document.getElementById("demo19").innerHTML = nums;

// 20. Print only positive nums [-1,2,-3,4]. → Output: 2 4
let arr20 = [-1,2,-3,4]
let nums1 ="";
for (let i = 0; i < arr20.length; i++){
	if (arr20[i] > 0){
		nums1 += arr20[i] + " ";
	}
}
cl(nums1);
document.getElementById("demo20").innerHTML = nums1;

// 21. Print length of [100,200]. → Output: 2
let arr21 = [100,200];
let result8 = arr21.length;
cl(result8);
document.getElementById("demo21").innerHTML = result8;


// 22. Print boolean values [true,false,true]. → Output: true false true
let arr22 = [true,false,true];
let result9 = arr22.join(" ");
cl(result9);
document.getElementById("demo22").innerHTML = result9;


// 23. Count strings in [1,"hi",2,"yo"];. → Output: 2
let arr23 = [1,"hi",2,"yo"];
let count4 ="";
for (let i = 0; i < arr23.length; i++){
	if (typeof arr23[i] === "string"){
		count4++
	}
}
cl(count4);
document.getElementById("demo23").innerHTML = count4;

// 24. Count numbers in ["a",2,"b",3]. → Output: 2
let arr24 = ["a",2,"b",3];
let count5 ="";
for (let i = 0; i < arr24.length; i++){
	if (typeof arr24[i] === "number"){
		count5++
	}
}
cl(count5);
document.getElementById("demo24").innerHTML = count5;

// 25. Convert [true,false] to 1 0. → Output: 1 0
let val1, val2;
if (true){
	val1 = 1;
}else{
	val2 = 0;
}
if (false){
	val1 = 1
}else{
	val2 = 0;
}
cl(val1, val2);
document.getElementById("demo25").innerHTML = val1 + " " + val2;

// 26. Count letters in ['x','y','z']. → Output: 3
let arr26 = ['x','y','z'];
let count6 ="";
for (let i = 0; i < arr26.length; i++){
	if (typeof arr26[i] === "string"){
		count6++
	}
}
cl(count6);
document.getElementById("demo26").innerHTML = count6;

// 27. Find difference between max-min [8,3,6]. → Output: 5
let arr27 = [8,3,6];
let difference = Math.max(...arr27) - Math.min(...arr27);
cl(difference);
document.getElementById("demo27").innerHTML = difference

// 28. Print sum of even indexes [10,20,30,40]. → Output: 40
let arr28 = [10,20,30,40];
sum3 = 0;
for (let i=0; i < arr28.length; i++){
	if (i % 2 ===0 ){
		sum3 += arr28[i];
	}
}
cl(sum3);
document.getElementById("demo28").innerHTML = sum3;

// 29. Print sum of odd indexes [10,20,30,40]. → Output: 60
let arr29 = [10,20,30,40];
sum4 = 0;
for (let i=0; i < arr28.length; i++){
	if (i % 2 !==0 ){
		sum4 += arr29[i];
	}
}
cl(sum4);
document.getElementById("demo29").innerHTML = sum4;


// 30. Print middle element [5,10,15]. → Output: 10
let arr30 = [5,10,15];
let middleIndex = Math.floor(arr30.length/2);
cl(arr30[middleIndex]);
document.getElementById("demo30").innerHTML = arr30[middleIndex];


// MEDIUM TASKS (30)
// =====================
// 31. Filter even numbers [1,2,3,4,5]. → Output: [2,4]
let arr31 =[1,2,3,4,5]
let num2 = "";
let even = arr31.filter(num => num % 2 ===0)
cl(even);
document.getElementById("demo31").innerHTML = even;

// 32. Filter odd numbers [6,7,8,9]. → Output: [7,9]
let arr32 =[6,7,8,9]
let num3 = "";
let odd = arr32.filter(num => num % 2 !==0)
cl(odd);
document.getElementById("demo32").innerHTML = odd;


// 33. Count duplicates in [1,2,2,3]. → Output: Duplicate: 2
let arr33 = [1,2,2,3];
let count9 = 0;
for (let i = 0; i < arr33.length; i++){
	for (let j = i + 1; j < arr33.length; j++){
		if (arr33[i] === arr33[j]){
			count9++;
		}
	}
}
document.getElementById("demo33").innerHTML = count9;
cl(count9);

// 34. Remove duplicates [1,1,2,3,3];

let arr34 = [1,1,2,3,3];
let result11= [...new Set (arr34)];
document.getElementById("demo34").innerHTML = result11;
cl(result11);

// 35. Reverse [10,20,30,40]. → Output: [40,30,20,10]
let arr35 = [10,20,30,40];
let result12 = arr35.reverse();
document.getElementById("demo35").innerHTML = result12;
cl(result12);
// 36. Square each [2,3,4]. → Output: [4,9,16]
let arr36 = [2,3,4];
const Square =[];
for (let i = 0; i < arr36.length; i++){
	Square.push(arr36[i]*arr36[i]);
}
document.getElementById("demo36").innerHTML = Square;
cl(Square);
// 37. Double each [1,2,3]. → Output: [2,4,6]
let arr37 = [1,2,3];
const Double =[];
for (let i = 0; i < arr37.length; i++){
	Double.push(arr37[i]*2);
}
document.getElementById("demo37").innerHTML = Double;
cl(Double);
// 38. Get only numbers [1,"hi",3,"ok"]. → Output: [1,3];
let arr38 = [1,"hi",3,"ok"]
let num4 =[];
for (let i = 0; i < arr38.length; i++){
	if (typeof arr38[i] === "number"){
		num4.push(arr38[i]);
	}
}
cl(num4);
document.getElementById("demo38").innerHTML = num4;

// 39. Get only strings [7,"hi","bye"]. → Output: ["hi","bye"]
let arr39 = [7,"hi","bye"]
let num5 =[];
for (let i = 0; i < arr39.length; i++){
	if (typeof arr39[i] === "string"){
		num5.push(arr39[i]);
	}
}
cl(num5);
document.getElementById("demo39").innerHTML = num5;

// 40. Find longest string ["a","abcd","bc"]. → Output: "abcd"
let arr40 =["a","abcd","bc"];
let longest ="";
for(let i = 0; i <arr40.length; i++){
	if (typeof arr40[i] === "string" && arr40[i].length >longest.length){
		longest = arr40[i];
	}
}
cl(longest);
document.getElementById("demo40").innerHTML = longest;


// 41. Count vowels in ["a","e","i","o"]. → Output: 4
let arr41 = ["a","e","i","o"];
let count11= 0;
let vowels = "aeiouAEIOU";
for (let i = 0; i < arr41.length; i++){
	if (vowels.includes(arr41[i])){
		count11++;
	}
}
cl(count11);
document.getElementById("demo41").innerHTML = count11;


// 42. Print index of max [3,9,7]. → Output: 1
let arr42 = [3,9,7];
let result14 = arr42.indexOf(Math.max(...arr42));
cl(result14);
document.getElementById("demo42").innerHTML = result14


// 43. Print index of min [8,5,6]. → Output: 1
let arr43 = [8,5,6];
let minIndex = arr43.indexOf(Math.min(...arr43));
cl(minIndex);
document.getElementById("demo43").innerHTML = minIndex


// 44. Pair index + value [1,2]. → Output: 0-1, 1-2
let arr44 = [1,2];
let result44 = "";
arr44.forEach((val, idx) => {
	result44 += `${idx} -${val} `;
})
cl(result44);
document.getElementById("demo44").innerHTML = result44

// 45. Sum nested array [[1,2],[3,4]]. → Output: 10
// 46. Flatten [[1,2],[3,4]]. → Output: [1,2,3,4]
let arr45 = [[1,2],[3,4]];
let result45 = arr45.flat();
cl(result45);
document.getElementById("demo45").innerHTML = result45

// 47. Count primes [2,3,4,5]. → Output: 3
// 48. Check palindrome [1,2,1]. → Output: true
// 49. Check palindrome [1,2,3]. → Output: false
// 50. Print unique chars ['a','b','a','c']. → Output: a b c
let arr46 = ['a','b','a','c'];
let result50 = [...new Set(arr46)];
cl(result50);
document.getElementById("demo50").innerHTML = result50


// 51. Find difference of sums [1,2,3,4] evens-odds. → Output: 2


// 52. Find all divisible by 3 [3,6,7,8,9]. → Output: [3,6,9]


// 53. Count truthy items [0,"hi",false,1]. → Output: 2


// 54. Count falsy items [0,"",null,false]. → Output: 4

// 55. Generate frequency map [a,a,b]. → Output: {a:2,b:1}
// 56. Print chars of ["hi","ok"]. → Output: h i o k
let arr56 = ["hi","ok"];
let result56 = arr56.join("").split('').join(' ');
cl(result56);
document.getElementById("demo56").innerHTML = result56

// 57. Count digits in [12,345,6]. → Output: Total digits=6
let arr57 =  [12,345,6];
let result57 = arr57.join('').length;
cl(result57);
document.getElementById("demo57").innerHTML = result57


// 58. Index of target 4 in [1,2,4,5]. → Output: 2
let arr58 =  [1,2,4,5];
let result58 = arr58.indexOf(4)
cl(result58);
document.getElementById("demo58").innerHTML = result58


// 59. Total string lengths ["hi","ok"]. → Output: 4
let arr59 =  ["hi","ok"];
let result59 = arr59.join('').length;
cl(result59);
document.getElementById("demo59").innerHTML = result59


// 60. Count uppercase ["Hi","OK","hey"]. → Output: 2
let arr60 = ["Hi","OK","hey"];
let result60 = arr60.filter(x => x === x.toUpperCase()).length;
cl(result60);
document.getElementById("demo60").innerHTML = result60;

