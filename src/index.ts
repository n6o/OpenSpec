// OpenSpecのメインエクスポート
// CLIとコア機能の両方を外部に公開する

// CLIコマンド実装をエクスポート
export * from './cli/index.js';

// コア機能（init, archive, list, validateなど）をエクスポート
export * from './core/index.js';