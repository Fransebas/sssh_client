import LinearProgress from '@material-ui/core/LinearProgress';
import React from 'react';

export function LinearLoading({ percentage }) {
	return (
		<LinearProgress variant="determinate" value={percentage *100} />
	);
}
