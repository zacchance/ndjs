//
// Data type.
// 
export enum DTypeEnum
{
    VOID = -1,
    UINT8 = 0,
    UINT16 = 1,
    UINT32 = 2,
    UINT64 = 3,
    INT8 = 4,
    INT16 = 5,
    INT32 = 6,
    INT64 = 7,
    FLOAT16 = 8,
    FLOAT32 = 9,
    FLOAT64 = 10,
}

export type DTypeLike = DTypeEnum | number | string;

export class DType
{
    static VOID: number = -1;       // Undefined
    static UINT8: number = 0;       // 8-bit unsigned integer
    static UINT16: number = 1;      // 16-bit unsigned integer
    static UINT32: number = 2;      // 32-bit unsigned integer
    static UINT64: number = 3;      // 64-bit unsigned integer
    static INT8: number = 4;        // 8-bit signed integer
    static INT16: number = 5;       // 16-bit signed integer
    static INT32: number = 6;       // 32-bit signed integer
    static INT64: number = 7;       // 64-bit signed integer
    static FLOAT16: number = 8;     // 16-bit float
    static FLOAT32: number = 9;     // 32-bit float
    static FLOAT64: number = 10;    // 64-bit float

    // Convert from string
    static fromNumber(n: number): number
    {
        switch (n)
        {
            case -1:
                return DType.VOID;
            case 0:
                return DType.UINT8;
            case 1:
                return DType.UINT16;
            case 2:
                return DType.UINT32;
            case 3:
                return DType.UINT64;
            case 4:
                return DType.INT8;
            case 5:
                return DType.INT16;
            case 6:
                return DType.INT32;
            case 7:
                return DType.INT64;
            case 8:
                return DType.FLOAT16;
            case 9:
                return DType.FLOAT32;
            case 10:
                return DType.FLOAT64;
            default:
                throw new Error("Type '" + String(n) + "' not recognized.");
        }
    }

    // Convert from string
    static fromString(s: string): number
    {
        switch (s)
        {
            case "void":
                return DType.VOID;
            case "uint8":
                return DType.UINT8;
            case "uint16":
                return DType.UINT16;
            case "uint32":
                return DType.UINT32;
            case "uint64":
                return DType.UINT64;
            case "int8":
                return DType.INT8;
            case "int16":
                return DType.INT16;
            case "int32":
                return DType.INT32;
            case "int64":
                return DType.INT64;
            case "float16":
                return DType.FLOAT16;
            case "float32":
                return DType.FLOAT32;
            case "float64":
                return DType.FLOAT64;
            default:
                throw new Error("Type '" + s + "' not recognized.");
        }
    }
}

export function dtype(dt: DTypeLike): number
{
    if (typeof dt === "number")
    {
        return DType.fromNumber(dt);
    }
    else if (typeof dt === "string")
    {
        return DType.fromString(dt);
    }
    else
    {
        throw new Error("Bad dtype: " + (typeof dt));
    }
}