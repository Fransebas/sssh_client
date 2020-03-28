import React, { Component, useState } from 'react';
import { connect } from 'react-redux';
import { Theme } from '../../../Themes/Themes';
import ProcessStatus from '../index';
import { ClickableDiv } from '../../../components/BuildingBlocks/GUI/ClickableDiv';
import { SelectableItem } from '../../../components/BuildingBlocks/GUI/SelectableItem';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Layout2 } from '../../../components/BuildingBlocks/GUI/Layouts/Layout2';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Loading } from '../../../components/BuildingBlocks/GUI/Loading';

const parentDiv = {
	width: '100%',
	height: '100%',
	overflowX: 'scroll',
	overflowY: 'scroll',
	backgroundColor: Theme.plugin.backgroundColor
};

interface ProcessStatusCProps {
	processList: [{}], // a map of things, it varies depending on the OS
	loading: boolean;
}

interface ProcessStatusCState {

}

function isCommand(key: string): boolean {
	return key.includes('COMMAND') || key.includes('CMD');
}

function meanLenght(arr: [], key: string) {
	var avg = 0;
	arr.forEach(e => {
		avg += e[key].length;
	});
	if (arr.length > 0)
		avg /= arr.length;
	return avg;
}

class Cell extends Component {

	constructor(props) {
		super(props);
		this.state = {
			cap: true
		};
	}

	render() {
		const { sizes, value, text, onClick, headersKeys, i, j } = this.props;
		const { cap } = this.state;

		var key = headersKeys[i];

		console.log('sizes', sizes);

		var width = cap ? Math.min(sizes[key] * 12, 250.0) : null;

		return (
			<td style={{
				border: '1px solid black'
			}}>
				<CopyToClipboard text={value}>
					<ClickableDiv onClick={() => onClick(j)}
					              style={{
						              height: 20,
						              //width,
						              overflow: 'hidden'
					              }}>
						{text}
					</ClickableDiv>
				</CopyToClipboard>
			</td>
		);
	}
}


function CommandText(value: string): string {
	var parts = value.split('/');
	return parts[parts.length - 1];
}


function Row({ process, headersKeys, sizes, OnClick, cap = true, j }) {
	//console.log("headersKeys", headersKeys);
	var cells = [];

	for (let i = 0; i < headersKeys.length; i++) {
		cells.push(<Cell onClick={OnClick} sizes={sizes} value={process[headersKeys[i]]}
		                 text={process[headersKeys[i]]}
		                 headersKeys={headersKeys} j={j} i={i} cap={cap}/>);
	}

	return (
		<tr style={{
			border: '1px solid black'
		}}>
			{cells}
		</tr>
	);
}

class ProcessStatusC extends Component<ProcessStatusCProps, ProcessStatusCState> {

	constructor(props) {
		super(props);
		this.state = {
			selectedProcess: null
		};
	}

	componentWillMount() {
		const { dispatch } = this.props;
		dispatch(ProcessStatus.dispatchActions().getProcess());
	}

	OnRefreshClick() {
		const { dispatch } = this.props;
		dispatch(ProcessStatus.dispatchActions().getProcess());
	}

	OnRowClick(i) {
		const { processList } = this.props;
		console.log('i', i);
		this.setState({ selectedProcess: processList[i] });
	}

	render() {
		const { processList, loading } = this.props;
		const { selectedProcess } = this.state;


		var headers = [];
		var headersKeys = [];

		var rows = [];
		var sizes = {};

		// The key for the command column can vary
		var cmdKey = '';
		if (processList.length > 0) {
			for (var key in processList[0]) {
				if (isCommand(key)) {
					cmdKey = key;
					continue;
				}
				headers.push(<th style={{
					textAlign: 'left',
					border: '1px solid black'
				}}> {key} </th>);
				headersKeys.push(key);
				sizes[key] = meanLenght(processList, key);
			}

			headers.push(<th style={{
				textAlign: 'left',
				border: '1px solid black'
			}}> {cmdKey} </th>);
			headersKeys.push(cmdKey);
			sizes[key] = meanLenght(processList, cmdKey);
		}


		console.log('headersKeys', headersKeys);

		processList.forEach((process, j) => {
			rows.push(<Row cap={true} sizes={sizes} headersKeys={headersKeys} OnClick={(i) => this.OnRowClick(i)}
			               process={process} j={j}/>);
		});

		if (loading)
			return (<Loading/>);

		console.log('selectedProcess', selectedProcess);

		return (
			<Layout2>
				<div style={{
					height: '100%',
					overflow: 'scroll'
				}}>
					<table style={{
						borderCollapse: 'collapse'
					}}>
						{headers}
						{rows}
					</table>
				</div>

				<div size={20} style={{
					borderTop: '1px solid ' + Theme.detailsColor
				}}>
					<CIconButton type={'refresh'} onClick={() => this.OnRefreshClick()}/>
					*Click a cell to copy it's value*
				</div>
			</Layout2>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.processStatus
	};
}

export default connect(mapStateToProps)(ProcessStatusC);
