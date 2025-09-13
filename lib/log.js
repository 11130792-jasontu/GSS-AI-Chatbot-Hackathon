export function log(str){
    console.log(new Date().toISOString()+`[INFO]: ${str}`);
}