let myPromise = new Promise(function(resolve,reject){
 
 
    setTimeout(function() {
        resolve("Data received successfully!");
    }, 2000);

});

console.log("Loading..");

myPromise.then(function(result){
   console.log(result);
});