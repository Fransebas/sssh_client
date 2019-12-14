import {SSHEncoding} from '../SSH/SSHEncoding'

class Message {
    event; // string
    msg; // string
    timestamp; // long
    ID; // string
    constructor(obj) {
        obj && Object.assign(this, obj);
    }
}


export class CustomWebSocket {
    SEPARATOR = ":";
    socket;
    user;
    ID;
    isAuth = false;

    events = {};

    encoder;

    constructor(address) {
        this.socket = new WebSocket(address);
        this.socket.onmessage = (evt) => {
            var data;
            if (this.encoder){
                data = evt.data;
            } else {
                data = evt.data;
            }
            var message = new Message(JSON.parse(data));
            var event = message.event;
            if (this.events[event]) {
                this.events[event](message.msg);
            } else {
                console.log("Socket received unrecognized event : " + event);
            }
        };
        this.On("session", () => {
            this.isAuth = true;
        })
    }

    setUser(user){
        this.user = user;
        //this.encoder = new SSHEncoding("6368616e679520746869731070617373");
        console.log("user", this.user);
        // ServerCreator with the server
        // The user could be already stored in memory or something
        // In the secure version, the user should include all necessary keys to validate its identity
        this.Emit('session', JSON.stringify(JSON.stringify(this.user)));
    }

    OnOpen(f) {
        this.socket.onopen = f;
    }

    OnClose(f) {
        this.socket.onclose = f;
    }

    On(event, f) {
        this.events[event] = f;
    }

    Emit(event, msg) {
        var message = {
            event,
            msg,
            timestamp : new Date().getMilliseconds(),
            ID : this.user.ID
        };
        this.socket.send(JSON.stringify(message));
    }
}



