

/*

* */

export class PackageAssembler {
  packages  = {};

  addPackage(part  : PackagePart, resolve){
    if (part.TotalPackages === 1){
      // easily handle one part messages
      // even so this case is handled in the other case
      resolve(part.Message);
    } else{
      var storedPart : PackageAssembled = {
        Messages : new Array(part.TotalPackages),
        ID : part.ID,
        mode : part.mode,
        TotalPackages : part.TotalPackages,
        CurrentPackages : 0,
        callback : resolve
      };
      if (part.ID in this.packages){
        // Retrieved incomplete package
        storedPart = this.packages[part.ID];
      }else {
        // Store new package
        this.packages[part.ID] = storedPart;
      }
      storedPart.CurrentPackages += 1;
      storedPart.Messages[part.PackageNumber] = part.Message;

      // if the package is completed, send it
      if (storedPart.CurrentPackages === storedPart.TotalPackages){
        storedPart.callback(storedPart.Messages.join(""));
        delete this.packages[part.ID]
      }
    }
  }
}

export class PackagePart {
  Message : string;
  Size  : number;
  TotalPackages : number;
  PackageNumber : number;
  ID : string;
  mode : string; // binary or string
}

export class PackageAssembled {
  Messages : [string];
  TotalPackages : number;
  CurrentPackages : number;
  ID : string;
  callback : (data) => void;
  mode : string; // binary or string
}
