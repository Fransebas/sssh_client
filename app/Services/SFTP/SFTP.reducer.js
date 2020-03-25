import { filesConstants } from './SFTP.constants';


export const initialState = {
	rootFile: '/',
	prevStack: [],
	nextStack: [],
	prevRoot: null,
	nextRoot: null,
	files: []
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


// PrevRoot and nextStack are arrays that works as stacks
const filesReducer = (state = initialState, action) => {
	switch (action.type) {
		case filesConstants.FILES_LS_FULFILLED:
			var prevStack = [...state.prevStack, state.rootFile];
			var nextStack = [];
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack)
			};
		case filesConstants.FILES_LS_PREV_FULFILLED:
			var prevStack = state.prevStack.slice(0, state.prevStack.length - 1);
			var nextStack = [...state.nextStack, state.rootFile];
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack)
			};
		case filesConstants.FILES_LS_NEXT_FULFILLED:
			var prevStack = [...state.prevStack, state.rootFile];
			var nextStack = state.nextStack.slice(0, state.nextStack.length - 1);
			return {
				...state,
				...generalFileReducer(action, prevStack, nextStack)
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
		default:
			return state;
	}
};

export default filesReducer;
