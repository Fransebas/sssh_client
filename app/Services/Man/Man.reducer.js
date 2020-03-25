import {manConstants} from './Man.service';

export const initialState = {
    manpage: ""
};

const manReducer = (state = initialState, action) => {
    switch (action.type) {
        case manConstants.MAN_GET_PAGE_FULFILLED:
            return {
                ...state,
                manpage: action.manpage,
            };
	    case manConstants.DISPLAY:
		    return {
			    ...state,
			    manpage: action.manpage,
		    };
        default:
            return state;
    }
};

export default manReducer
