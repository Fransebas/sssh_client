import {commandsListConstants} from '../Services/CommandList/CommandList.service'

const initialState = {
    commands: []
};

const commandListReducer = (state = initialState, action) => {
    switch (action.type) {
        case commandsListConstants.CMND_LIST_GET_SUCCESS:

            return {
                ...state,
                commands: action.commands,
            };
        default:
            return state;
    }
};

export default commandListReducer
