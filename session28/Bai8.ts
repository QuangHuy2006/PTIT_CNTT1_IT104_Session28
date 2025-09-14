type Callback = (result: (number | string)[], index: number,value: (number | string)) => void;
const filterArray: (number | string)[] = [];
const callBackFunction = (
  array: (number | string)[],
  index: number = 0,
  valueNeedToFilter: (number | string)
) => {
  if (index < array.length) {
    if (array[index] === valueNeedToFilter) {
      if (typeof array[index] === "number") {
        filterArray.push(Number(array[index]));
      } else {
        filterArray.push(String(array[index]));
      }
    }
    callBackFunction(array, index + 1, valueNeedToFilter);
  }
};
const processFunction = (
  array: (number | string)[],
  callBackFunction: Callback,
  value: (number | string),
) => {
  callBackFunction(array,0, value);
};
const array: number[] = [1, 2, 3, 4, 5, 6];
processFunction(array, callBackFunction, 2);
console.log(filterArray);
