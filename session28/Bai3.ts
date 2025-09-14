type Callback = (result: number[]) => void;
const array: number[] = [1,2,3,4,5];
const callBackFunction = (array: number[]) => {
    for(let i of array){
        setTimeout(() => console.log("phan tu thu: ", i), 1000);
    }
}
const processArray = (array: number[], callbackFunction: Callback) => {
    callBackFunction(array);
}
processArray(array, callBackFunction);