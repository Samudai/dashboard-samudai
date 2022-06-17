// # Webpack configuration file. 
// # Created by Daymere (Ivan Konotopchyk)
// # link: https://freelancehunt.com/freelancer/Daymere.html

// Modules
const path = require("path");
const dotenv = require("dotenv").config();
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const { HotModuleReplacementPlugin } = require("webpack");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

// Paths
const src = "./src";
const dist = "./build";

// Environment variables
const envi = {
    isProduction: process.env.NODE_ENV === "production",
    isDevelopment: process.env.NODE_ENV === "development",
    isFavicon: Boolean(+process.env.HTML_FAVICON),
    isMinify: Boolean(+process.env.MINIFY),
    htmlTitle: process.env.HTML_TITLE,
    port: process.env.PORT
};

// Rules
const getRules = () => {
    const rules = [
        {
            test: /\.(svg|woff(2)?|eot|ttf|otf)$/,
            type: "asset/resource",
            generator: {
                filename: "fonts/[name][hash][ext][query]"
            }
        },
        {
            test: /\.(svg|png|jpe?g|webp|gif)$/,
            type: "asset/resource",
            generator: {
                filename: "img/[name][hash][ext][query]"
            }
        },
        {
            test: /\.(webw|mp4|avi)$/,
            type: "asset/resource",
            generator: {
                filename: "media/[name][hash][ext][query]"
            }
        },
        {
            test: /\.(s[ac]ss)$/,
            use: [
                MiniCssExtractPlugin.loader,
                "css-loader",
                {
                    loader: "sass-loader",
                    options: {
                        sassOptions: {
                            outputStyle: envi.isProduction && envi.isMinify 
                                ? "compressed" 
                                : "expanded"
                        }
                    }
                }
            ]
        },
        {            
            test: /\.(jsx?)$/,
            use: {
                loader: 'babel-loader',
                options: {
                    presets: [
                        ['@babel/preset-env', {
                            "targets": "defaults"
                        }],
                        '@babel/preset-react'
                    ],
                    plugins: [
                        "@babel/plugin-proposal-private-methods",
                        "@babel/plugin-proposal-class-properties",
                    ]
                },
            }
        }
    ];

    return rules;
};

// Plugins
const getPlugins = () => {
    const plugins = [
        new CleanWebpackPlugin(),
        new HtmlWebpackPlugin({
            title: envi.htmlTitle ?? "Website",
            favicon: envi.isFavicon && './favicon.png',
            minify:  envi.isProduction,
            showErrors: envi.isDevelopment,
            template: './index.html',
            inject: true,
        }),
        new MiniCssExtractPlugin({
            filename: "[name].[hash].css",
        }),
        new HotModuleReplacementPlugin(),
    ];

    return plugins;
};

// Devtool
const getDevtool = () => {
    return envi.isDevelopment
        ? 'source-map'
        : void 0;
};

// Config file
module.exports = {
    context: path.resolve(__dirname, src),
    entry: ['@babel/polyfill', "./index"],
    output: {
        path: path.resolve(__dirname, dist),
        filename: "[name].[hash].js",
        publicPath: "/"
    },
    resolve: {
        extensions: ['.js', '.jsx', '.json'],
        alias: {
            '@': path.resolve(__dirname, src),
            '@images': path.resolve(__dirname, src, 'assets', 'images'),
            '@fonts': path.resolve(__dirname, src, 'assets', 'fonts'),
            '@media': path.resolve(__dirname, src, 'assets', 'media'),
            '@components': path.resolve(__dirname, src, 'components'),
            '@hooks': path.resolve(__dirname, src, 'hooks'),
            '@pages': path.resolve(__dirname, src, 'pages'),
            '@styles': path.resolve(__dirname, src, 'scss'),
            '@ui': path.resolve(__dirname, src, 'UI'),
        }
    },
    optimization: {
        minimize: envi.isProduction && envi.isMinify
    },
    target: 'web',
    devServer: {
        port: envi.port || 5000,
        contentBase: path.resolve(__dirname, src),
        watchContentBase: true,        
        hot: true,
        inline: true,
        historyApiFallback: {
            "*": "index.html"
        },
        proxy: {
            "/api": "http://localhost:7337"
        }
    },
    target: 'web',
    performance: {
        maxEntrypointSize: 512000,
        maxAssetSize: 512000
    },
    devtool: getDevtool(),
    plugins: getPlugins(),
    module: {
        rules: getRules()
    },
};