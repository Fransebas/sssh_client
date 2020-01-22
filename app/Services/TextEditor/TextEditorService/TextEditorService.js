// import * as monaco from 'monaco-editor'
import * as monaco from "monaco-editor/esm/vs/editor/editor.api";
// require.config({ paths: { 'vs': 'monaco-editor/min/vs' }});

// Since packaging is done by you, you need
// to instruct the editor how you named the
// bundles that contain the web workers.
self.MonacoEnvironment = {
	getWorkerUrl: function (moduleId, label) {
		if (label === 'json') {
			return './json.worker.bundle.js';
		}
		if (label === 'css') {
			return './css.worker.bundle.js';
		}
		if (label === 'html') {
			return './html.worker.bundle.js';
		}
		if (label === 'typescript' || label === 'javascript') {
			return './ts.worker.bundle.js';
		}
		return './editor.worker.bundle.js';
	}
}


function getLenguage(extension: string) {
	if (["js", "jsx"].indexOf(extension) > -1){
		return "javascript"
	} else if  (["py"].indexOf(extension) > -1) {
		return "python"
	} else if  (["java"].indexOf(extension) > -1) {
		return "java"
	}  else if  (["cs"].indexOf(extension) > -1) {
		return "csharp"
	}  else if  (["html"].indexOf(extension) > -1) {
		return "html"
	}
	return extension;
}



class Editors {
	editor;
	link(id : string, container : JSX.Element){
		if (!this.editor){
			this.editor = monaco.editor.create(container, {
				value: "",
				language: 'javascript',
				scrollbar: {
					vertical: 'auto',
					horizontal: 'auto'
				},
				theme: "vs-dark",
				automaticLayout: true,
			});
		} else {
			var model = this.editor.getModel();
			console.log("language id", model.getLanguageIdentifier());
			this.editor = monaco.editor.create(container, {
				automaticLayout: true,
				language: 'javascript',
			});
			this.editor.setModel(model);
		}
	}

	setLanguage(lang){
		console.log("lang = ", lang);
		console.log("language = ", getLenguage(lang));
		var model = this.editor.getModel();
		console.log("language id", model.getLanguageIdentifier());
		monaco.editor.setModelLanguage(this.editor.getModel(), getLenguage(lang));

		var model = this.editor.getModel();
		console.log("language id", monaco.languages.getLanguages());
	}

	setValue(value : string){
		this.editor.setValue(value);
	}

	getValue(){
		return this.editor.getValue();
	}

	create(id : string, container : JSX.Element, value : string, language){
		if (!this.editor){
			this.editor = monaco.editor.create(container, {
				value,
				language
			});
		}
	}
}

export var editors = new Editors();
