import { dtype, DTypeLike, DType } from "./dtype.ts"

/*
Types
*/
type NestedArray<T> = Array<T> | Array<NestedArray<T>>;
export type ArrayLike = NDArray | NestedArray<number> | number;
type InputArrayLike = NestedArray<number> | number;
export type ShapeLike = Array<number>;
type NumericTypedArray =
    | Int8Array
    | Uint8Array
    | Int16Array
    | Uint16Array
    | Float16Array
    | Int32Array
    | Uint32Array
    | Float32Array
    | BigInt64Array
    | BigUint64Array
    | Float64Array;

/*
Classes
*/
export class NDArray {
    shape: ShapeLike = [];
    dtype: number = DType.VOID;
    stride: Array<number> = [];
    buffer: NumericTypedArray | null = null;
    transposed: boolean = false;

    constructor(arr: ArrayLike, shape: Array<number> | null = null, dt: DTypeLike = DType.FLOAT32) {
        if (shape == null) {
            shape = arrayShape(arr);
        }
        this.shape = shape;
        this.dtype = dtype(dt);
        this.buffer = newBuffer(this.shape, this.dtype);
        this.stride = strideFromShape(shape);
        this.transposed = false;
    }

    // -------------------
    // Computed Attributes
    // -------------------

    size(): number {
        // Check for any data
        if (this.shape.length > 0) {
            let num = 1;
            for (let ii = 0; ii < this.shape.length; ii++) {
                num *= this.shape[ii];
            }
            return num;
        }
        else {
            return 0;
        }
    }

    // --------------
    // Public Methods
    // --------------

    add(arr: ArrayLike): NDArray {

    }

    assign(arr: ArrayLike): NDArray {
        return this;
    }

    get(indices: any): number {
        return 0;
    }

    ndim(): number {
        return this.shape.length;
    }

    set(indices: any): NDArray {
        return this;
    }

    slice(indices: any): NDArray {
        return this;
    }

    transpose(): NDArray {
        this.transposed = !this.transposed;
        return this;
    }
}

export function array(arr: ArrayLike, shape: ShapeLike, dt: DTypeLike = DType.FLOAT32) {
    return new NDArray(shape, dt);
}

export function asArray(arr: ArrayLike): NDArray {
    return arr;
}

/*
* Determine array shape from Array.
*
* Parameters
* ----------
* arr : ArrayLike
*     Input array.
*
* Returns
* -------
* shape : ShapeLike
*     Array shape.
*/
export function arrayShape(arr: InputArrayLike): ShapeLike {
    var shape = [];
    if (typeof arr === "number") {
        return [];
    }
    else {
        let currArr: NestedArray<number> | number = arr;
        let stop = false;
        while (!stop) {
            if (typeof currArr != "number") {
                shape.push(currArr.length);
                let nextArr: NestedArray<number> | number = currArr[0];
                stop = (typeof nextArr === "number");
                currArr = nextArr;
            }
        }
        return shape;
    }
}

/*
* Determine array shape from Array.
*
* Parameters
* ----------
* arr : ArrayLike
*     Input array.
*
* Returns
* -------
* shape : ShapeLike
*     Array shape.
*/
export function assignBuffer(arr: InputArrayLike, shape: ShapeLike, buffer: Buffer): void {
    let currArr: NestedArray<number> | number = arr;
    let stop = false;
    while (!stop) {
        if (typeof currArr != "number") {
            shape.push(currArr.length);
            let nextArr: NestedArray<number> | number = currArr[0];
            stop = (typeof nextArr === "number");
            currArr = nextArr;
        }
    }
}

function newBuffer(shape: ShapeLike, dtype: DType): NumericTypedArray {
    var numElem = 1;
    for (let ii = 0; ii < shape.length; ii++) {
        numElem *= shape[ii];
    }
    switch (dtype) {
        case 0:
            return new Uint8Array(numElem);
        case 1:
            return new Uint16Array(numElem);
        case 2:
            return new Uint32Array(numElem);
        case 3:
            return new BigUint64Array(numElem);
        case 4:
            return new Int8Array(numElem);
        case 5:
            return new Int16Array(numElem);
        case 6:
            return new Int32Array(numElem);
        case 7:
            return new BigInt64Array(numElem);
        case 8:
            return new Float16Array(numElem);
        case 9:
            return new Float32Array(numElem);
        case 10:
            return new Float64Array(numElem);
        default:
            throw new Error("Bad dtype.");
    }
}

function strideFromShape(shape: ShapeLike) {
    var stride = [1];
    if (shape.length > 1) {
        for (let ii = 1; ii < shape.length; ii++) {
            stride.push(shape[ii - 1] * stride[ii - 1]);
        }
    }
    return stride;
}

export function index(stride: Array<number>, ...indices: Array<number>): number {
    if (stride.length != indices.length) {
        throw new Error("Stride and indices must be of same length.");
    }
    let ix = 0;
    for (let ii = 0; ii < stride.length; ii++) {
        ix += stride[ii] * indices[ii];
    }
    return ix;
}