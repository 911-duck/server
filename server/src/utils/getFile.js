import { readFile } from "fs";
import path from "path";

const getFile = (__filename,dir,file) => {
    let result
    readFile(path.join(__filename,"..",dir,file), 'utf-8', (err, data) => {
        if (err) throw err;
        result = JSON.parse(data);
        console.log(path.join(__filename,"..",dir,file),result)
    });
    return result
}

export default getFile