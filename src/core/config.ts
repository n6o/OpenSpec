// ========================================
// OpenSpec 設定定義
// ========================================
// このファイルはOpenSpecの基本設定と対応AIツールを定義する

// OpenSpecのルートディレクトリ名
export const OPENSPEC_DIR_NAME = 'openspec';

// OpenSpecが生成したファイルを識別するためのマーカー
// これらのマーカーで囲まれた部分は、OpenSpecが管理する領域
export const OPENSPEC_MARKERS = {
  start: '<!-- OPENSPEC:START -->',
  end: '<!-- OPENSPEC:END -->'
};

// OpenSpecの設定インターフェース
export interface OpenSpecConfig {
  aiTools: string[]; // ユーザーが選択したAIツールのIDリスト
}

// AIツールオプションのインターフェース
export interface AIToolOption {
  name: string;         // ツールの表示名
  value: string;        // ツールの内部ID
  available: boolean;   // ツールが利用可能かどうか
  successLabel?: string; // 成功時に表示するラベル
}

// サポートされているAIツールの一覧
// Claude Code, Cursor, Cline, GitHub Copilotなど、多くのAIアシスタントに対応
export const AI_TOOLS: AIToolOption[] = [
  { name: 'Auggie (Augment CLI)', value: 'auggie', available: true, successLabel: 'Auggie' },
  { name: 'Claude Code', value: 'claude', available: true, successLabel: 'Claude Code' },
  { name: 'Cline', value: 'cline', available: true, successLabel: 'Cline' },
  { name: 'CodeBuddy Code (CLI)', value: 'codebuddy', available: true, successLabel: 'CodeBuddy Code' },
  { name: 'CoStrict', value: 'costrict', available: true, successLabel: 'CoStrict' },
  { name: 'Crush', value: 'crush', available: true, successLabel: 'Crush' },
  { name: 'Cursor', value: 'cursor', available: true, successLabel: 'Cursor' },
  { name: 'Factory Droid', value: 'factory', available: true, successLabel: 'Factory Droid' },
  { name: 'OpenCode', value: 'opencode', available: true, successLabel: 'OpenCode' },
  { name: 'Kilo Code', value: 'kilocode', available: true, successLabel: 'Kilo Code' },
  { name: 'Qoder (CLI)', value: 'qoder', available: true, successLabel: 'Qoder' },
  { name: 'Windsurf', value: 'windsurf', available: true, successLabel: 'Windsurf' },
  { name: 'Codex', value: 'codex', available: true, successLabel: 'Codex' },
  { name: 'GitHub Copilot', value: 'github-copilot', available: true, successLabel: 'GitHub Copilot' },
  { name: 'Amazon Q Developer', value: 'amazon-q', available: true, successLabel: 'Amazon Q Developer' },
  { name: 'Qwen Code', value: 'qwen', available: true, successLabel: 'Qwen Code' },
  { name: 'AGENTS.md (works with Amp, VS Code, …)', value: 'agents', available: false, successLabel: 'your AGENTS.md-compatible assistant' }
];
