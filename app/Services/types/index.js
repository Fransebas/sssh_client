export interface Service {
	name: string;
	reducer: (state :any, action : any) => any;
	constants: any,
	actions: any,
	initialState : any
}
