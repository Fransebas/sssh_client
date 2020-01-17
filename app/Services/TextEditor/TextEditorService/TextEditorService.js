import * as monaco from "monaco-editor/esm/vs/editor/editor.api";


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
			this.editor = monaco.editor.create(container, {
				automaticLayout: true
			});
			this.editor.setModel(model);
		}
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
