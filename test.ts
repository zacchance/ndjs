import {NDArray, arrayShape} from "./src/ndarray";

var shape = arrayShape(0);
console.log(shape);

shape = arrayShape([0]);
console.log(shape);

shape = arrayShape([[1, 2, 3], [4, 5, 6]]);
console.log(shape);

shape = arrayShape([[[[1, 2, 3], [4, 5, 6]]]]);
console.log(shape);