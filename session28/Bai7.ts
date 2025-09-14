type Callback = (result: number[] | string[]) => void;
const callBackFunction = (array: number[] | string[], index: number = 0) => {
  if (index < array.length) {
    console.log(
      `Vi tri: ${index} | Phan tu: ${array[index]} | mang: ${array}`
    );
    callBackFunction(array, index + 1);
  }
};
const processFunction = (
  array: number[] | string[],
  callBackFunction: Callback
) => {
  callBackFunction(array);
};
const array: number[] = [1, 2, 3, 4, 5, 6];
processFunction(array, callBackFunction);
