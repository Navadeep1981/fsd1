const events = require('events');

const eventEmitter = new events.EventEmitter();

eventEmitter.on('myEvent', (msg) => {
    console.log(msg);
});

eventEmitter.emit('myEvent', "First Event");