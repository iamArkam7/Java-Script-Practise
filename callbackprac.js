function greet(name,callback){
    console.log("Hello",name);

    callback();
}
function message(){
    console.log("Hello java Script");
}
greet("Arkam",message)