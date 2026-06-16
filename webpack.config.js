module.exports = {
    entry: './src/index.js',
    output: {
        path: './dist',
        filename: 'bundle.js',
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                exclude: 'node_modeules',
                use: {
                    loader: 'babel-loader'
               }
            }
        ]
    },
    devServer: {
        static: './dist'
    },
    resolve: {
        extensions: [
            '.js',
            '.jsx',
        ]
    }
}