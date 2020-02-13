export const FOLDER = "directory";

export function isFolder(file: FileModel) {
	return file.type === FOLDER;
}

export class FileModel {
    path = "";
    type = FOLDER;

    // a folder is a type of file
    subfiles = {}; //  { [id: string]: FileModel; }

    prevFile = null;
    nextFile = null;


    constructor(path) {

        // remove multiple spaces for a single space
        path = path.replace(/[\n\r\s\t]+/g, ' ');
        this.path = path;
        this.path = path.replace('\n', '');
        this.type = path.split(': ')[1];
        this.path = path.split(': ')[0];

        if (path === ".." || path === ".") {
            this.path = path;
        } else {
            const ending = this.getRelativePath().split('.');
        }
    }

    getPrevFile() {
        if (this.prevFile)
            this.prevFile.setNextFile(this);
        return this.prevFile ? this.prevFile : this;
    }

    getNextFile() {
        return this.nextFile ? this.nextFile : this;
    }

    setPrevFile(file) {
        this.prevFile = file;
    }

    setNextFile(file) {
        this.nextFile = file;
    }

    getSubFiles() // : FileModel[]
    {
        var types = {};
        var keys = Object.keys(this.subfiles);
        var files = [];
        keys.forEach(k => {
            // files.push(this.subfiles[k])
            if (types[this.subfiles[k].type]) {
                types[this.subfiles[k].type].push(this.subfiles[k])
            } else {
                types[this.subfiles[k].type] = [this.subfiles[k]]
            }
        });

        var typeKeys = Object.keys(types);
        typeKeys.forEach(k => files = [...files, ...types[k]]);

        return files;
    }

    isFolder() {
        return this.type === FOLDER;
    }

    setSubFolders(subpaths) {
        //this.subfiles[ this.path + "/.."] = new FileModel(this.path + "/..");
        //this.subfiles[this.path + "/."] = new FileModel(this.path + "/.");
        if (this.isFolder()) {
            subpaths.forEach(p => {
                if (p === "") return;
                const file = new FileModel(p);
                file.setPrevFile(this);
                this.subfiles[file.getRelativePath()] = file;
            })
        } else {

        }
    }

    getRelativePath() {
        if (this.path === "/")
            return this.path;
        const route = this.path.split('/');
        return route[route.length - 1];
    }
}


