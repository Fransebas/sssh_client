import {manConstants} from '../Services/Man/Man.service';

const initialState = {
    manpage: ""
};

const manReducer = (state = initialState, action) => {
    switch (action.type) {
        case manConstants.MAN_GET_PAGE_SUCCESS:
            return {
                ...state,
                manpage: action.manpage,
            };
        default:
            return state;
    }
};

export default manReducer