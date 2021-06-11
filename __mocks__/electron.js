module.exports = {
    require: jest.fn(),
    match: jest.fn(),
    app: jest.fn(),
    remote: {
        app: {
            getPath: () => "/Users/sffranco/Library/Application Support/Electron",
        },
    },
    dialog: jest.fn(),
};
