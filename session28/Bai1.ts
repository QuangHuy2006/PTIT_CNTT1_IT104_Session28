type CallBack = (result: number) => void;
const CallBackResult = (result: number) => {
  console.log("result: ", result);
};
const calculate = (a: number, b: number, callBackFunction: CallBack) => {
  const res: number = a + b;
  callBackFunction(res);
};

calculate(1, 2, CallBackResult);