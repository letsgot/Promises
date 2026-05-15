// callback hell------------------------------------------------------------------------
// console.log("start");




// setTimeout(() => {
//     console.log("hello")
// }, 0)

// function welcome(channel, cb) {
//     setTimeout(() => {
//         console.log(`welcome to my ${channel}`);
//         cb();
//     }, 10)
// }

// function likeMyChannel(cb) {
//     setTimeout(() => {
//         console.log("Like my channel");
//         cb();
//     }, 0)
// }

// function shareMyVideo(cb) {
//     setTimeout(() => {
//         console.log("share my video");
//         cb();
//     }, 0);
// }

// // pyramid problem or callback hell
// const message = welcome("Roadside coder", () => {
//     likeMyChannel(() => {
//         shareMyVideo(() => {
//             likeMyChannel(() => {
//                 shareMyVideo(() => {

//                 })
//             })
//         })
//     })
// })

// console.log("end");


// Promises -----------------------------------------------------------

// console.log("start");

// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const check = true;
//         if (check) resolve("promise resolved");
//         else reject("promise reject")
//     }, 0);
// })

// promise.then((data)=>{
//     console.log("Resolved, ",data);
// })
// .catch((err)=>{
//     console.log("Error, ",err)
// })

// console.log("end");

// Implement this with promise ----------------------------------------------------------------------

// const message = welcome("Roadside coder", () => {
//     likeMyChannel(() => {
//         shareMyVideo(() => {
//             likeMyChannel(() => {
//                 shareMyVideo(() => {

//                 })
//             })
//         })
//     })
// })

function welcome(channel) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`welcome to my ${channel}`)
        }, 0)
    })
}

function likeMyChannel() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Like my channel`)
        }, 0)
    })
}

function shareMyVideo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('share my video');
        }, 0);
    })
}

/// normal way to write promises ---------------------------------------------------------- but still got pyramid like structure 
// const promise = welcome("Roadside code");
// promise.then((d1) => {
//     console.log(d1)
//     likeMyChannel().then((d2) => {
//         console.log(d2)
//         shareMyVideo().then((d3) => {
//             console.log(d3);
//             likeMyChannel().then((d4) => {
//                 console.log(d4);
//                 shareMyVideo().then((d5) => {
//                     console.log(d5);
//                 })
//             })
//         })
//     })
// })

// promise chaining to avoid the problem -- easy code readability
// welcome("Roadside coder").then((data)=>{
//     console.log(data);
//     return likeMyChannel();
// })
// .then((data)=>{
//     console.log(data);
//     return shareMyVideo();
// })
// .then((data)=>{
//     console.log(data);
//     return likeMyChannel();
// })
// .then((data)=>{
//     console.log(data);
//     return shareMyVideo();
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log("Error ",err);
// })


// Another way to write this in more simple way -- Promise Combinators ------------------------------------------------------------
// 4 types - Promise.all , Promise.any , Promise.race , Promise.allSettled
// Promise.all() - Waits for all promises to succeed.
// Fails immediately if any one fails.
// Promise.allSettled() - Waits for all promises, whether success or failure.
// Promise.race() - Returns result of the first settled promise
// (success OR failure).
// Promise.any() - Returns the first successful promise.
// Ignores failures unless all fail.

// const promise = Promise.all([welcome("Roadside coder"), likeMyChannel(), shareMyVideo()]);
// promise.then((data) => {
//     console.log(data);
// })
// .catch((err) => {
//     console.log("Error, ", err);
// })

// const promise = Promise.race([welcome("Roadside coder"), likeMyChannel(), shareMyVideo()]);
// promise.then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log("Error, ", err);
// })

// const promise = Promise.any([welcome("Roadside coder"), likeMyChannel(), shareMyVideo()]);
// promise.then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log("Error, ", err);
// })

// const promise = Promise.allSettled([welcome("Roadside coder"), likeMyChannel(), shareMyVideo()]);
// promise.then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log("Error, ", err);
// })

// Using async await approach ----------------------------------------------------------------------------------------------------------------------

// async function always return an promise 
// const res = async function Result() {
//     try {
//         const wel = await welcome("Roadside coder");
//         const like = await likeMyChannel();
//         const share = await shareMyVideo();
//         return { wel, like, share };
//     } catch (error) {
//         console.log("Error, ", error);
//     }
// }

// console.log(res());  // promise with pending state 

// res().then((data)=>{
//     console.log(data);  //{ wel: 'welcome to my Roadside coder',like: 'Like my channel',share: 'share my video' }
// })


//// Promise polyfill ---------------------------------------------------------------------------------------------------------------------------------------------------

// function myPromise(executor){
//    let state = "pending";
//    let value = undefined;
//    let handlers = [];

//    function resolve(val){
//        if(state === "fulfilled") return;
//        state = "fulfilled";
//        value = val;

//        handlers.forEach((handler)=>{
//           handler(val);
//        })
//    }

//    this.then = function(cb){
//     if(state === "fulfilled"){
//       cb(value);
//     }
//     else{
//       handlers.push(cb);
//     }
//    }

//    executor(resolve);

// }

// const promise = new myPromise((resolve)=>{
//     // setTimeout(()=>{
//     //     resolve(1);
//     // },0);
//     resolve(1);
// })

// promise.then((val)=>{
//   console.log(val);
// })

// console.log("sync");


// Promise --- handling resolve and reject -----------------------------------------------------------------------------------------------------------------------


// function myPromise(executor){

//    let state = "pending";

//    let value = undefined;
//    let reason = undefined;

//    let handlers = [];
//    let rejectHandlers = [];

//    function resolve(val){

//        if(state !== "pending") return;

//        state = "fulfilled";

//        value = val;

//        handlers.forEach((handler)=>{

//           queueMicrotask(()=>{
//               handler(value);
//           })

//        })

//    }

//    function reject(err){

//        if(state !== "pending") return;

//        state = "rejected";

//        reason = err;

//        rejectHandlers.forEach((handler)=>{

//           queueMicrotask(()=>{
//               handler(reason);
//           })

//        })

//    }

//    this.then = function(cb){

//       if(state === "fulfilled"){

//           queueMicrotask(()=>{
//               cb(value);
//           })

//       }else if(state === "pending"){

//           handlers.push(cb);

//       }

//       return this;

//    }

//    this.catch = function(cb){

//       if(state === "rejected"){

//           queueMicrotask(()=>{
//               cb(reason);
//           })

//       }else if(state === "pending"){

//           rejectHandlers.push(cb);

//       }

//       return this;

//    }

//    executor(resolve,reject);

// }

// Promise polyfill -- handling chaining thing =---------------------------------------------------------------------------------------------------------------------------
// function MyPromise(executor){

//     let state = "pending";
//     let value;
//     let handlers = [];
//     let errorHandlers = [];

//     function resolve(val){

//         if(state !== "pending") return;

//         state = "fulfilled";
//         value = val;

//         handlers.forEach((handler)=>{
//             queueMicrotask(()=>{
//                 handler(value);
//             })
//         })

//     }

//     function reject(err){

//         if(state !== "pending") return;

//         state = "rejected";
//         value = err;

//         errorHandlers.forEach((handler)=>{
//             queueMicrotask(()=>{
//                 handler(value);
//             })
//         })

//     }

//     this.then = function(cb){

//         return new MyPromise((resolve,reject)=>{

//             function handleSuccess(val){

//                 try{

//                     const result = cb(val);

//                     if(result instanceof MyPromise){

//                         result.then(resolve).catch(reject);

//                     }else{
//                         resolve(result);
//                     }

//                 }catch(err){
//                     reject(err);
//                 }

//             }

//             if(state === "fulfilled"){

//                 queueMicrotask(()=>{
//                     handleSuccess(value);
//                 })

//             }else if(state === "pending"){

//                 handlers.push(handleSuccess);

//             }

//         })

//     }

//     this.catch = function(cb){

//         return new MyPromise((resolve,reject)=>{

//             function handleError(err){

//                 try{

//                     const result = cb(err);

//                     resolve(result);

//                 }catch(error){
//                     reject(error);
//                 }

//             }

//             if(state === "rejected"){

//                 queueMicrotask(()=>{
//                     handleError(value);
//                 })

//             }else if(state === "pending"){

//                 errorHandlers.push(handleError);

//             }

//         })

//     }

//     try{
//         executor(resolve,reject);
//     }catch(err){
//         reject(err);
//     }

// }


//////////Promise myAll polyfill --------------------------------------------------------------------------------------------------------------------------

// ======================================================
// 1. Promise.all Polyfill
// ======================================================

// Features:
// - Runs all promises in parallel
// - Returns result in same order
// - Rejects immediately if any promise fails

Promise.myAll = function (promises) {

    return new Promise((resolve, reject) => {

        if (!Array.isArray(promises)) {
            return reject(new TypeError("Input must be an array"));
        }

        let results = [];
        let completed = 0;

        if (promises.length === 0) {
            return resolve([]);
        }

        promises.forEach((promise, index) => {

            Promise.resolve(promise)
                .then((value) => {

                    results[index] = value;
                    completed++;

                    if (completed === promises.length) {
                        resolve(results);
                    }

                })
                .catch((err) => {
                    reject(err);
                });

        });

    });

};


// Example
Promise.myAll([
    Promise.resolve("A"),
    Promise.resolve("B"),
    100
])
.then(console.log)
.catch(console.error);





// ======================================================
// 2. Promise.allSettled Polyfill
// ======================================================

// Features:
// - Waits for all promises
// - Never rejects
// - Returns status + value/reason

Promise.myAllSettled = function (promises) {

    return new Promise((resolve) => {

        if (!Array.isArray(promises)) {
            throw new TypeError("Input must be an array");
        }

        let results = [];
        let completed = 0;

        if (promises.length === 0) {
            return resolve([]);
        }

        promises.forEach((promise, index) => {

            Promise.resolve(promise)

                .then((value) => {

                    results[index] = {
                        status: "fulfilled",
                        value: value
                    };

                })

                .catch((err) => {

                    results[index] = {
                        status: "rejected",
                        reason: err
                    };

                })

                .finally(() => {

                    completed++;

                    if (completed === promises.length) {
                        resolve(results);
                    }

                });

        });

    });

};


// Example
Promise.myAllSettled([
    Promise.resolve("Success"),
    Promise.reject("Failed"),
    10
])
.then(console.log);






// ======================================================
// 3. Promise.race Polyfill
// ======================================================

// Features:
// - Returns first settled promise
// - Can resolve OR reject

Promise.myRace = function (promises) {

    return new Promise((resolve, reject) => {

        if (!Array.isArray(promises)) {
            return reject(new TypeError("Input must be an array"));
        }

        promises.forEach((promise) => {

            Promise.resolve(promise)
                .then(resolve)
                .catch(reject);

        });

    });

};


// Example
Promise.myRace([
    new Promise((res) => setTimeout(() => res("First"), 1000)),
    new Promise((res) => setTimeout(() => res("Second"), 2000))
])
.then(console.log);






// ======================================================
// 4. Promise.any Polyfill
// ======================================================

// Features:
// - Returns first fulfilled promise
// - Ignores rejected promises
// - Rejects only if ALL fail

Promise.myAny = function (promises) {

    return new Promise((resolve, reject) => {

        if (!Array.isArray(promises)) {
            return reject(new TypeError("Input must be an array"));
        }

        let errors = [];
        let rejectedCount = 0;

        if (promises.length === 0) {
            return reject(new AggregateError([], "All promises rejected"));
        }

        promises.forEach((promise, index) => {

            Promise.resolve(promise)

                .then(resolve)

                .catch((err) => {

                    errors[index] = err;
                    rejectedCount++;

                    if (rejectedCount === promises.length) {
                        reject(
                            new AggregateError(
                                errors,
                                "All promises rejected"
                            )
                        );
                    }

                });

        });

    });

};


// Example
Promise.myAny([
    Promise.reject("Error 1"),
    Promise.reject("Error 2"),
    Promise.resolve("Success")
])
.then(console.log)
.catch(console.error);
