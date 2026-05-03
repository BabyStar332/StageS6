const webpack = require("@nativescript/webpack");

module.exports = (env) => {
	webpack.init(env);

	webpack.chainWebpack((config) => {
		config.plugin('DefinePlugin').tap((args) => {
			const g = '(typeof global !== "undefined" ? global : globalThis)';

			// Polyfill performance
			args[0]['performance'] = `${g}.performance || { now: () => Date.now(), mark: () => {}, measure: () => {}, clearMarks: () => {}, clearMeasures: () => {}, getEntriesByName: () => [], getEntriesByType: () => [], getEntries: () => [] }`;
			args[0]['queueMicrotask'] = `${g}.queueMicrotask || ((cb) => Promise.resolve().then(cb))`;

			return args;
		});
	});

	return webpack.resolveConfig();
};
