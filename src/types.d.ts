export { BundleThemeArgsType } from './common.types.js';
export {
    ThemesBundlerConfigType,
    WriteStylesReturnType,
    StyleUpdateCallbackPayloadType,
    StyleUpdateCallbackType
} from './themesBundler/themesBundler.types.js';
export { ThemeBundlerConfigType } from './themeBundler/themeBundler.types.js';

export declare class ThemeBundler {
    themeName: string;
    constructor(config?: import('./themeBundler/themeBundler.types.js').ThemeBundlerConfigType);
}

export declare class ThemesBundler {
    constructor(config?: import('./themesBundler/themesBundler.types.js').ThemesBundlerConfigType);
    initialize(watch?: boolean): Promise<boolean>;
}
