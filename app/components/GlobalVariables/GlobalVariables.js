import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Text } from '../BuildingBlocks/GUI/Text';
import globalVariables from '../../Services/GlobalVariables';
import { Input } from '../BuildingBlocks/GUI/Input';
import CloudDownload from '@material-ui/core/SvgIcon/SvgIcon';
import { Theme } from '../../Themes/Themes';
import IconButton from '@material-ui/core/IconButton';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { CopyToClipboard } from 'react-copy-to-clipboard';

const divStyle = {
	//height: "25px",
	overflowX: 'scroll',
	display: 'flex',
	justifyContent: 'space-between',
	alignItems: 'center'
	// height : "30px"
};


// Only show the variables, maybe in the future we can edit them =(
export class Variable extends Component {

	constructor(props) {
		super(props);
		this.state = {
			isEditing: false
		};
	}

	onEditClick() {
		const { isEditing } = this.state;
		this.setState({ isEditing: !isEditing });
	}

	onCheckClick() {
		const { dispatch } = this.props;
		dispatch(globalVariables.dispatchActions().setVar());
	}

	render(): React.ReactElement<any, string | React.JSXElementConstructor<any>> | string | number | {} | React.ReactNodeArray | React.ReactPortal | boolean | null | undefined {
		const { name, value } = this.props;
		const { isEditing } = this.state;


		return (
			<div style={divStyle}>
				{!isEditing ?
					<>
						{/* Nomral view */}
						<div className="item">
							<Subtitle> {name}={value} </Subtitle>
						</div>
						<div className="item">
							{/*Sadly we can't edit variables yet =(*/}
							{/*<CIconButton type="edit" onClick={() => this.onEditClick()}> </CIconButton>*/}
							<CopyToClipboard text={name + "=" + value}>
								<CIconButton type="copy"> </CIconButton>
							</CopyToClipboard>
						</div>
					</>
					:
					<>
						{/* Editing view */}
						<div className="item">
							<Input name={name} value={value} type="text" sep="="> {name} </Input>
						</div>
						<div className="item">
							<CIconButton type="clear" onClick={() => this.onEditClick()}> </CIconButton>
							<CIconButton type="check" onClick={() => this.onEditClick()}> </CIconButton>
						</div>
					</>
				}
			</div>
		);
	}
}

export class GlobalVariables extends Component {

	constructor(props) {
		super(props);
	}

	componentDidMount(): void {
		const { dispatch } = this.props;
		dispatch(globalVariables.dispatchActions().getGlobalVars());
	}

	render() {
		const { globalVars } = this.props;

		var vars = [];
		for (let i = 0; i < globalVars.length; i++) {
			var vvar = globalVars[i];
			vars.push(
				<Variable name={vvar.Name} value={vvar.Value}> </Variable>
			);
		}

		return (
			<div style={{
				height: '100%',
				overflow: 'scroll'
			}}>
				{vars}
			</div>
		);
	}

}


function mapStateToProps(state) {
	return {
		...state.globalVariables
	};
}

export default connect(mapStateToProps)(GlobalVariables);
