import StoredServer from '../StoredServer/StoredServer';
import { Title } from '../BuildingBlocks/GUI/Title';
import React from 'react';

export function ServerList({ servers, onEditClick }) {
	var serversDom = [];
	for (const key in servers) {
		var server = servers[key];
		serversDom.push(
			<StoredServer  {...server} onEdit={onEditClick}>

			</StoredServer>
		);
	}

	return (
		<div style={{
			height: '100%',
			width: '100%',
			overflowX: 'scroll'
		}}>
			<Title> Servers </Title>
			{serversDom}
		</div>
	);
}
