interface Task {
  taskName: string;
  time: number;
}
type CallBack = (result: Task[]) => void;
const callBackFunction = (array: Task[]) => {
  for (let i of array) {
    setTimeout(
      () => console.log(`Task ${i.taskName} da duoc hoan thanh`),
      i.time
    );
  }
};
const processArray = (array: Task[], callBackFunction: CallBack) => {
  callBackFunction(array);
};
const array = [
  { taskName: "A", time: 1000 },
  { taskName: "B", time: 1500 },
  { taskName: "C", time: 2000 },
];
processArray(array, callBackFunction);
