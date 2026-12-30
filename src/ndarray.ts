import {dtype, DTypeLike, DType} from "./dtype.ts"

type ArrayLike = Array<number> | number;
type ShapeLike = Array<number>;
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

export class NDArray
{
    shape: ShapeLike = [];
    dtype: number = DType.VOID;
    stride: Array<number> = [];
    buffer: NumericTypedArray | null = null;

    constructor(shape: Array<number>, dt: DTypeLike)
    {
        this.shape = shape;
        this.dtype = dtype(dt);
        this.buffer = newBuffer(this.shape, this.dtype);
        this.stride = strideFromShape(shape);
    }
}

export function array(arr: ArrayLike, shape: ShapeLike, dt: DTypeLike = DType.FLOAT32)
{
    return new NDArray(shape, dt);
}

function newBuffer(shape: ShapeLike, dtype: DType): NumericTypedArray
{
    var numElem = 1;
    for (let ii = 0; ii < shape.length; ii++)
    {
        numElem *= shape[ii];
    }
    switch (dtype)
    {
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

function strideFromShape(shape: ShapeLike)
{
    var stride = [1];
    if (shape.length > 1)
    {
        for (let ii = 1; ii < shape.length; ii++)
        {
            stride.push(shape[ii - 1]*stride[ii - 1]);
        }
    }
    return stride;
}