import LinearProgress from '@material-ui/core/LinearProgress';
import React from 'react';
import { Theme } from '../../../Themes/Themes';

export function LinearLoading({ percentage }) {
	return (
		<LinearProgress variant="determinate" value={percentage *100} />
	);
}

export class Loading extends React.Component {

	i = 0;
	constructor(props){
		super(props);
		this.state = {
			baseWord : "Loading...",
			showing : "",
			coverBase : "\u258D",
			cover : "\u258D",
			i : 0,
			intervalID : ""
		};
	}

	onTick(){
		const { baseWord, coverBase, showing, i} = this.state;
		var cover = coverBase;
		var showing2 = showing;
		var wordL = baseWord.length;
		var i2 = i;

		var stages = [
			6,
			6 + wordL*2,
			6 + wordL*2 + 10,
			6 + wordL*2 + 10 + wordL*2
		];
		if (i <= stages[0]){

		} else if (i <= stages[1]){

			var j = i - stages[0];
			//console.log("i",i);
			showing2 = baseWord.substring(0, (j/2)%(wordL+1));

		} else if (i <= stages[2]) {

		} else if (i <= stages[3]) {

			var j = i - stages[2];
			showing2 = baseWord.substring(0, (wordL - j/2)%(wordL+1));

		} else {
			i2 = 0;
		}
		if (i%2 === 0)
			cover = "\u258F";
		i2++;
		this.setState({showing:showing2, cover, i : i2});
	}

	componentDidMount(){
		var intervalID = setInterval(() => this.onTick(), 100);
		this.setState({intervalID})
	}

	componentWillUnmount(){
		clearInterval(this.state.intervalID);
	}

	render() {
		const { showing,cover } = this.state;
		return (
			<div style={{
				height:"100%",
				width:"100%",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
			}}>
				<div style={{
					fontFamily : Theme.fontFamily,
					color : Theme.plugin.color
				}}>
					{showing + cover}
				</div>
			</div>
		);
	}
}
