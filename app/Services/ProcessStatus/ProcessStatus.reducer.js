import { ProcessStatus } from './index';

export const initialState = {
	processList: [],
	loading : true,
	error : ""
};


const processStatusReducer = (state = initialState, action) => {
    switch (action.type) {
        case ProcessStatus.constants.PS_GET_FULFILLED:
            return {
                ...state,
	            processList: action.processList,
	            loading: false
            };
	    case ProcessStatus.constants.PS_GET_REJECTED:
		    return {
			    ...state,
			    loading: false,
			    error:"Error loading process"
		    };
	    case ProcessStatus.constants.PS_GET_PENDING:
		    return {
			    ...state,
			    loading : true
		    };
        default:
            return state;
    }
};

export default processStatusReducer
