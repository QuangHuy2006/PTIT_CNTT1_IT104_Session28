type Callback = (result: number | string) => void;
const delayedCallback = (callbackFunction: Callback, time: number) => {
    setTimeout(callbackFunction, time);
}