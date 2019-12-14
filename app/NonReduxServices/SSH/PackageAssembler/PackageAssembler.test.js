import { SSSHClient } from '../SSSHClient';
import { PackageAssembler } from './PackageAssembler';

test('assemble packages', async () => {
  var packages = [
    {"Message":"12345678","Size":8,"TotalPackages":4,"PackageNumber":0,"ID":"XVlBzgbaiCMRAjWwhTHc"},
    {"Message":"9abcdefg","Size":8,"TotalPackages":4,"PackageNumber":1,"ID":"XVlBzgbaiCMRAjWwhTHc"},
    {"Message":"hijkmnop","Size":8,"TotalPackages":4,"PackageNumber":2,"ID":"XVlBzgbaiCMRAjWwhTHc"},
    {"Message":"qrstuvwx","Size":8,"TotalPackages":4,"PackageNumber":3,"ID":"XVlBzgbaiCMRAjWwhTHc"}
  ];
  var assembler = new PackageAssembler();
  var f = (data) => {
    console.log(data)
    expect(data).toBe("123456789abcdefghijkmnopqrstuvwx")
  };

  for (let i = 0; i < 4; i++) {
    assembler.addPackage(packages[i], f)
  }

});

test('assemble packages single package', async () => {
  var packages = [
    {"Message":"hello","Size":5,"TotalPackages":1,"PackageNumber":0,"ID":"XVlBzgbaiCMRAjWwhTHc"},
  ];
  var assembler = new PackageAssembler();
  var f = (data) => {
    console.log(data)
    expect(data).toBe("hello")
  };

  for (let i = 0; i < 4; i++) {
    assembler.addPackage(packages[i], f)
  }

});
