/**
 * Base webpack config used across other specific configs
 */

import path from 'path';
import webpack from 'webpack';
import { dependencies } from '../package.json';
import CircularDependencyPlugin from 'circular-dependency-plugin';



const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin');
const WorkerPlugin = require('worker-plugin');
//loader: "file-loader",

//console.log("dependencies",dependencies)/;

export default {
	externals: [
		...Object.keys(dependencies || {}),
	],
    optimization: {
        minimize: false
    },
	module: {
		rules: [
			{
				test: /\.jsx?$/,
				exclude: /node_modules/,
				use: {
					loader: 'babel-loader',
					options: {
						cacheDirectory: true
					}
				}
			},
			{
				test: /\.(ts|tsx)$/,
				exclude: /node_modules/,
				loader: 'ts-loader'
			},
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader']
			}
		]
	},

	output: {
		path: path.join(__dirname, '..', 'app'),
		// https://github.com/webpack/webpack/issues/1114
		libraryTarget: 'commonjs2'
	},

	/**
	 * Determine the array of extensions that should be used to resolve modules.
	 */
	resolve: {
		extensions: ['.js', '.tsx', '.ts', '.jsx', '.json']
	},

	plugins: [
		new webpack.EnvironmentPlugin({
			NODE_ENV: 'production'
		}),
		new WorkerPlugin(),
		//new MonacoWebpackPlugin(),
		new webpack.NamedModulesPlugin(),
		new webpack.ProvidePlugin({
			React: 'react',
			ReactDOM: 'react-dom',
			$: 'jquery',
			jQuery: 'jquery'
		}),
        // new CircularDependencyPlugin({
        //     // exclude detection of files based on a RegExp
        //     exclude: /node_modules/,
        //     // include specific files based on a RegExp
        //     include: /app/,
        //     // add errors to webpack instead of warnings
        //     failOnError: true,
        //     // allow import cycles that include an asyncronous import,
        //     // e.g. via import(/* webpackMode: "weak" */ './file.js')
        //     allowAsyncCycles: false,
        //     // set the current working directory for displaying module paths
        //     cwd: process.cwd(),
        // })
	]
};
