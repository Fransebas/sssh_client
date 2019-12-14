import {commandsConstants} from '../Services/commads.service.ts'
import {FileModel} from "../Models/FileModel";


const initialState = {
    rootFile: new FileModel("/: directory")
};


const commandReducer = (state = initialState, action) => {
    switch (action.type) {
        case commandsConstants.COMMANDS_GET_FILE_SUCCESS:
            const a = {
                ...state,
                rootFile: action.rootFile,
                caca : "caca"
            };
            return a;
        default:
            return state;
    }
};

export default commandReducer