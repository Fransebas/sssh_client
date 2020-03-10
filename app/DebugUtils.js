export function LogTime(tag, message){
	var obj = {message, time :  Date.now(), tag};
	console.log(message, obj);
}
