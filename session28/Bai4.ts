type Callback = (result: number) => void;
const array: number = 1;
const callBackFunction = (array: number) => {
  for (let i = 0; i < 8; i++) {
    setTimeout(() => console.log("phan tu thu: ", array++), 1000);
  }
};
const processArray = (array: number, callbackFunction: Callback) => {
  callBackFunction(array);
};
processArray(array, callBackFunction);
