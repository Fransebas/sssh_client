import { ProcessStatusConstants } from './ProcessStatus.constants';

export const initialState = {
	processList: [],
	loading : true,
	error : ""
};


const processStatusReducer = (state = initialState, action) => {
    switch (action.type) {
        case ProcessStatusConstants.PS_GET_FULFILLED:
            return {
                ...state,
	            processList: action.processList,
	            loading: false
            };
	    case ProcessStatusConstants.PS_GET_REJECTED:
		    return {
			    ...state,
			    loading: false,
			    error:"Error loading process"
		    };
	    case ProcessStatusConstants.PS_GET_PENDING:
		    return {
			    ...state,
			    loading : true
		    };
        default:
            return state;
    }
};

export default processStatusReducer
