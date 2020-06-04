// import * as monaco from 'monaco-editor'
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
// require.config({ paths: { 'vs': 'monaco-editor/min/vs' }});

// Since packaging is done by you, you need
// to instruct the editor how you named the
// bundles that contain the web workers.
// self.MonacoEnvironment = {
// 	getWorkerUrl: function (moduleId, label) {
// 		if (label === 'json') {
// 			return './json.worker.bundle.js';
// 		}
// 		if (label === 'css') {
// 			return './css.worker.bundle.js';
// 		}
// 		if (label === 'html') {
// 			return './html.worker.bundle.js';
// 		}
// 		if (label === 'typescript' || label === 'javascript') {
// 			return './ts.worker.bundle.js';
// 		}
// 		return './editor.worker.bundle.js';
// 	}
// }

let validLanguages = ["javascript", "python", "java", "csharp", "html", "json", "css", "rust"];


// TODO: there is a typo but I'm afraid to refactor
function getLenguage(iextension: string) {
	let extension = iextension.toLowerCase();
	if (['js', 'jsx', 'javascript'].indexOf(extension) > -1) {
		return 'javascript';
	} else if (['py', 'python'].indexOf(extension) > -1) {
		return 'python';
	} else if (['java'].indexOf(extension) > -1) {
		return 'java';
	} else if (['cs', 'csharp', 'c#'].indexOf(extension) > -1) {
		return 'csharp';
	} else if (['html'].indexOf(extension) > -1) {
		return 'html';
	}
	return extension;
}


class Editors {
	editor: monaco.editor.IStandaloneCodeEditor;

	link(id: string, container: JSX.Element) {
		if (!this.editor) {
			this.editor = monaco.editor.create(container, {
				value: '',
				language: 'text',
				scrollbar: {
					vertical: 'auto',
					horizontal: 'auto'
				},
				theme: 'vs-dark',
				automaticLayout: true
			});
		} else {
			var model = this.editor.getModel();
			this.editor = monaco.editor.create(container, {
				automaticLayout: true,
				language: 'javascript'
			});
			this.editor.setModel(model);
		}
	}

	focus(){
		this.editor.focus();
	}

	setLanguage(lang) {
		monaco.editor.setModelLanguage(this.editor.getModel(), getLenguage(lang));
	}


	find(pattern, isRegex: boolean = false, matchCase: boolean = false, wordSeparator?: string = null) {
		var model = this.editor.getModel();
		var patternAux = pattern;
		// if the find string is empty, use the currently selected string
		if (patternAux === '' || !patternAux) {
			patternAux = model.getValueInRange(this.editor.getSelection());
		}

		var currently_selected = model.getValueInRange(this.editor.getSelection());
		var start = model.getPositionAt(0);

		// if the selected text is equal to the searching string, then start from there
		if (patternAux === currently_selected) {
			this.editor.getSelection();
			start = this.editor.getSelection().getPosition();
		}

		var match = model.findNextMatch(pattern, start, isRegex, matchCase, null, false);
		this.editor.setSelection(match.range);
		this.editor.getAction('actions.find').run().then();
	}

	goto(lineNumber, column = 0){
		this.editor.revealLine(lineNumber);
		this.editor.setPosition({lineNumber, column})
	}

	replace(pattern, isRegex: boolean = false, matchCase: boolean = false, wordSeparator?: string = null){
		//console.log("this.editor.getSupportedActions()",this.editor.getSupportedActions());
		this.find(pattern,isRegex,matchCase,wordSeparator);
		this.editor.getAction('editor.action.startFindReplaceAction').run().then();
	}

	setValue(value: string) {
		this.editor.setValue(value);
	}

	getValue() {
		return this.editor.getValue();
	}

	create(id: string, container: JSX.Element, value: string, language) {
		if (!this.editor) {
			this.editor = monaco.editor.create(container, {
				value,
				language
			});
		}
	}
}

export var editors = new Editors();
