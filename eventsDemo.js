import { EventEmitter } from "node:events";

//三重传递
const myEmitter = new EventEmitter();

function greetHandler(name) {
    console.log('Hello ' + name);
}

 function goodbyeHandler(name) {
    console.log('Goodbye ' + name);
 }

 //Register event listener
 myEmitter.on('greet', greetHandler);
 myEmitter.on('goodbye', goodbyeHandler);

 //Emit events
 myEmitter.emit('greet','Jone');
 myEmitter.emit('goodbye','John');

 //Error handling
 myEmitter.on('error', (err) => {
    console.log('An Error Occurd:', err);
 });

 //Simulate error
 myEmitter.emit('error', new Error('Someting went wrong'));