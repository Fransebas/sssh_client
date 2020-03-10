export function exec(command): Promise<string> {
	const exec = require('child_process').exec;

	return new Promise((resolve, reject) => {
		exec(command, (err, stdout, stderr) => {
			if (!err) {
				resolve(stdout);
			} else {
				console.log("stderr",stderr);
				reject(err);
			}
		});
	});

}
