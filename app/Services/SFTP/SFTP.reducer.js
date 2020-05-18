import { filesConstants } from './SFTP.constants';


export const initialState = {
	rootFile: '/',
	prevStack: [],
	nextStack: [],
	prevRoot: null,
	nextRoot: null,
	files: [],
	loadingState : {
		loading : true,
		error : ""
	}
};

function getTop(stack: []) {
	if (stack.length <= 0)
		return null;
	return stack[stack.length - 1];
}

function generalFileReducer(action, prevStack, nextStack) {
	return {
		rootFile: action.newFiles.path,
		files: [...action.newFiles.files],
		prevStack,
		nextStack,
		prevRoot: getTop(prevStack),
		nextRoot: getTop(nextStack)
	};
}

function loadingReducer(state, action) {
	switch (action.type) {
		case filesConstants.FILES_LS_PENDING:
			return {
				loading : true,
				error : ""
			};
		case filesConstants.FILES_LS_PREV_PENDING:
			return {
				loading : true,
				error : ""
			};
		case filesConstants.FILES_LS_NEXT_PENDING:
			return {
				loading : true,
				error : ""
			};
		case filesConstants.FILES_LS_FULFILLED:
			return {
				loading : false,
				error : ""
			};
		case filesConstants.FILES_LS_PREV_FULFILLED:
			return {
				loading : false,
				error : ""
			};
		case filesConstants.FILES_LS_NEXT_FULFILLED:
			return {
				loading : false,
				error : ""
			};


		case filesConstants.FILES_LS_INFO_REJECTED:
			return {
				loading : false,
				error : "Error fetching files"
			};
		case filesConstants.FILES_LS_REJECTED:
			return {
				loading : false,
				error : "Error fetching files"
			};
		case filesConstants.FILES_LS_PREV_REJECTED:
			return {
				loading : false,
				error : "Error fetching files"
			};
		case filesConstants.FILES_LS_NEXT_REJECTED:
			return {
				loading : false,
				error : "Error fetching files"
			};
		default:
			return state;
	}
}

// PrevRoot and nextStack are arrays that works as stacks
const filesReducer = (state = initialState, action) => {

	state.loadingState = loadingReducer(state.loadingState, action);

	switch (action.type) {
		case filesConstants.FILES_LS_INFO_FULFILLED:
			var prevStack = [...state.prevStack, state.rootFile];
			var nextStack = [];
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack),
			};
		case filesConstants.FILES_LS_FULFILLED:
			var prevStack = [...state.prevStack, state.rootFile];
			var nextStack = [];
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack),
			};
		case filesConstants.FILES_LS_RAW_FULFILLED:
			var prevStack = [...state.prevStack, state.rootFile];
			var nextStack = [];
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack),
			};
		case filesConstants.FILES_LS_PREV_FULFILLED:
			var prevStack = state.prevStack.slice(0, state.prevStack.length - 1);
			var nextStack = [...state.nextStack, state.rootFile];
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack),
			};
		case filesConstants.FILES_LS_NEXT_FULFILLED:
			var prevStack = [...state.prevStack, state.rootFile];
			var nextStack = state.nextStack.slice(0, state.nextStack.length - 1);
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack),
			};
		case filesConstants.FILES_DOWNLOAD_REJECTED:
			return {
				...state,
				donwload_error:action.error.toString()
			};
		case filesConstants.FILES_DOWNLOAD_FULFILLED:
			return {
				...state,
				donwload_error:null
			};

		case filesConstants.FILES_INFO_FULFILLED:
			//name: ".497918.padl"
			// fabsolutePath: "/Users/fransebas/.497918.padl"
			var info = action.info;
			var files = state.files.map((file) => {
				if (file.fabsolutePath === info.path){
					console.log("Yes baby");
					return {...file, ...info, isRaw : false}
				}
				return file;
			});
			return {
				...state,
				files
			};
		default:
			return state;
	}
};

export default filesReducer;
