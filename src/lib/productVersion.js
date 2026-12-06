import metadata from '../../package.json' with {type:'json'};

export const PRODUCT_VERSION=`v${metadata.version.replace(/\.0$/,'')}`;
