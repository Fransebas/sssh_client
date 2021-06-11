import React from 'react';

export interface ITextEditor  {

    container;
    activateFileSelector;
    localFileSelectedPromise;


    getPath();

    getValue();

    setLanguage(lang : string);

    getEditor();

    onInputManager(inputManager);

    componentDidMount();

    sizeChange({width, height});
    // Return a promise with the selected file
    selectLocalFile() : Promise<string>;

    localFileSelected(path);
}
