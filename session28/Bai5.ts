type Callback = (result: boolean) => void;
const callbackFunction = (condition: boolean) => {
  console.log("dieu kien: ", condition);
};
const checkCondtion = (condition: boolean, callBackFunction: Callback) => {
    callBackFunction(condition);
}
checkCondtion(false, callbackFunction);