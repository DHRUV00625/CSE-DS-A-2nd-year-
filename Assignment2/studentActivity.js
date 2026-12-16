const EventEmitter = require('events');


const studentMonitor = new EventEmitter();


studentMonitor.on('login', (studentName) => {
    if (studentName) {
        console.log(`${studentName}: student logged successfully`);
    } else {
        console.log('student logged successfully');
    }
});


studentMonitor.on('assignment', (assignmentName) => {
    if (assignmentName) {
        console.log(`assignment submitted: ${assignmentName}`);
    } else {
        console.log('assignment submitted');
    }
});

studentMonitor.on('logout', (studentName) => {
    if (studentName) {
        console.log(`${studentName}: student logged out`);
    } else {
        console.log('student logged out');
    }
});

studentMonitor.on('exit', () => {
    console.log('exiting application');
});

console.log('Monitoring Student Activities');
studentMonitor.emit('login');
studentMonitor.emit('assignment');
studentMonitor.emit('logout');
studentMonitor.emit('exit');
