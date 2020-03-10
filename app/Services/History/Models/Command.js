export class Command {
    Index;
    Cmnd;
    constructor(obj){
        obj && Object.assign(this, obj)
    }
}