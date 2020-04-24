import GoldenLayout from 'golden-layout';
import {Provider, connect, ReactReduxContext} from 'react-redux';
import { goldenLayoutSingleton } from '../../NonReduxServices/GoldenLayout/GoldenLayoutSingleton';
import React from 'react';
import PropTypes from 'prop-types';


class GoldenLayoutWrapper extends React.Component {

	init(){
		// Build basic golden-layout config

		const config = goldenLayoutSingleton.getConfig();

		function wrapComponent(Component, store) {
			class Wrapped extends React.Component {
				render() {
					return (
						<Provider store={store}>
							<Component {...this.props}/>
						</Provider>
					);
				}
			}
			return Wrapped;
		};

		var layout = new GoldenLayout(config, this.layout);

		var components = goldenLayoutSingleton.getComponents();


		for (var name in components){
			var component = components[name];

			var c = wrapComponent(component, this.context.store);
			console.log("component", {component, name, c});
			layout.registerComponent(name, c);
		}

		layout.init();

		window.addEventListener('resize', () => {
			layout.updateSize();
		});
	}

	componentDidMount() {
		setTimeout(() => {
			this.init();
		}, 0);
	}

	render() {
		return (
			<div className='goldenLayout' ref={input => this.layout = input}/>
		);
	}
}

// ContextTypes must be defined in order to pass the redux store to exist in
// "this.context". The redux store is given to GoldenLayoutWrapper from its
// surrounding <Provider> in index.jsx.
GoldenLayoutWrapper.contextType = ReactReduxContext;
function mapStateToProps(state) {
	return {
		...state
	};
}

//export default connect(mapStateToProps)(GoldenLayoutWrapper);

export default GoldenLayoutWrapper;
