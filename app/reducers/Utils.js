const addConstant = (object, type, constant) => {
    object[`${type}_${constant}`] = `${type}_${constant}`;
}

export const Constants = (type, asyncConstants = [], constants = []) => {
    const object = {};

    for (const constant of asyncConstants) {
        addConstant(object, type, `${constant}_REQUEST`);
        addConstant(object, type, `${constant}_SUCCESS`);
        addConstant(object, type, `${constant}_FAILURE`);
    }

    for (const constant of constants) {
        addConstant(object, type, constant);
    }

    return object;
}


var GENERAL_CONSTANTS = ""
