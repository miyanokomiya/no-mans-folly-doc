import { defineConfig } from "vitepress";

const themeConfig = {
  // https://vitepress.dev/reference/default-theme-config
  nav: [{ text: "Home", link: "/" }],
  sidebar: [
    {
      text: "Getting started",
      link: "/getting-started",
    },
    {
      text: "Basics",
      items: [
        { text: "Shape basics", link: "/shape-basics" },
        { text: "Getting around", link: "/navigation" },
        { text: "Keyboard shortcuts", link: "/shortcuts" },
      ],
    },
    {
      text: "Workspace",
      items: [
        { text: "Workspace files", link: "/workspace-files" },
        { text: "Local workspace", link: "/workspace-local" },
      ],
    },
    {
      text: "Shapes",
      items: [
        { text: "Texts", link: "/shape-text" },
        { text: "Symbol", link: "/shape-symbol" },
        { text: "Sheet images", link: "/shape-sheet-image" },
        { text: "Vector networks", link: "/shape-vector-network" },
        { text: "Instruments", link: "/shape-instrument" },
        { text: "Templates and icons", link: "/templates-icons" },
        { text: "Advanced properties", link: "/shape-advanced-properties" },
      ],
    },
    {
      text: "Lines",
      items: [
        { text: "Lines", link: "/shape-line" },
        { text: "Line connections", link: "/shape-line-connection" },
        { text: "Line attachments", link: "/shape-line-attachment" },
        { text: "Smart branch", link: "/smart-branch" },
      ],
    },
    {
      text: "Layouts",
      items: [
        { text: "Align box", link: "/shape-alignbox" },
        { text: "Tables", link: "/shape-table" },
        { text: "Trees", link: "/shape-tree" },
        { text: "Boards", link: "/shape-board" },
      ],
    },
    {
      text: "Frames",
      link: "/frames/frame",
    },
    {
      text: "Texts",
      items: [
        { text: "Lists", link: "/text-style-list" },
        { text: "Shape Links", link: "/text-link-shape" },
      ],
    },
    {
      text: "Export",
      link: "/export",
    },
    {
      text: "Realtime collaboration",
      link: "/realtime",
    },
    {
      text: "Settings",
      items: [
        { text: "Grid", link: "/settings/grid" },
        { text: "Snap", link: "/settings/snap" },
        { text: "Preview dialog", link: "/settings/preview-dialog" },
      ],
    },
    {
      text: "Offline support",
      link: "/offline",
    },
    {
      text: "AI clients (MCP)",
      link: "/mcp",
    },
  ],
};
type ThemeConfig = typeof themeConfig;

const themeConfigJA: ThemeConfig = {
  nav: [{ text: "ホーム", link: "/ja" }],
  sidebar: [
    {
      text: "はじめに",
      link: "/ja/getting-started",
    },
    {
      text: "基本",
      items: [
        { text: "シェイプの基本", link: "/ja/shape-basics" },
        { text: "大きなダイアグラムを見て回る", link: "/ja/navigation" },
        { text: "キーボードショートカット", link: "/ja/shortcuts" },
      ],
    },
    {
      text: "ワークスペース",
      items: [
        { text: "ワークスペースファイル", link: "/ja/workspace-files" },
        { text: "ローカルワークスペース", link: "/ja/workspace-local" },
      ],
    },
    {
      text: "シェイプ",
      items: [
        { text: "テキスト", link: "/ja/shape-text" },
        { text: "シンボル", link: "/ja/shape-symbol" },
        { text: "シートイメージ", link: "/ja/shape-sheet-image" },
        { text: "ベクターネットワーク", link: "/ja/shape-vector-network" },
        { text: "計器", link: "/ja/shape-instrument" },
        { text: "テンプレートとアイコン", link: "/ja/templates-icons" },
        { text: "高度なプロパティ", link: "/ja/shape-advanced-properties" },
      ],
    },
    {
      text: "ライン",
      items: [
        { text: "ライン", link: "/ja/shape-line" },
        { text: "ラインコネクション", link: "/ja/shape-line-connection" },
        { text: "ラインアタッチメント", link: "/ja/shape-line-attachment" },
        { text: "スマートブランチ", link: "/ja/smart-branch" },
      ],
    },
    {
      text: "レイアウト",
      items: [
        { text: "アラインボックス", link: "/ja/shape-alignbox" },
        { text: "テーブル", link: "/ja/shape-table" },
        { text: "ツリー", link: "/ja/shape-tree" },
        { text: "ボード", link: "/ja/shape-board" },
      ],
    },
    {
      text: "フレーム",
      link: "/ja/frames/frame",
    },
    {
      text: "テキスト",
      items: [
        { text: "リスト", link: "/ja/text-style-list" },
        { text: "シェイプリンク", link: "/ja/text-link-shape" },
      ],
    },
    {
      text: "エクスポート",
      link: "/ja/export",
    },
    {
      text: "リアルタイムコラボレーション",
      link: "/ja/realtime",
    },
    {
      text: "設定",
      items: [
        { text: "グリッド", link: "/ja/settings/grid" },
        { text: "スナップ", link: "/ja/settings/snap" },
        { text: "プレビューダイアログ", link: "/ja/settings/preview-dialog" },
      ],
    },
    {
      text: "オフラインサポート",
      link: "/ja/offline",
    },
    {
      text: "AIクライアント (MCP)",
      link: "/ja/mcp",
    },
  ],
};

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "./src",
  sitemap: {
    hostname: "https://doc.no-mans-folly.com",
  },
  title: "No-man's folly",
  description: "Documentation for No-man's folly",
  head: [["link", { rel: "icon", href: "/no-mans-folly.svg" }]],
  locales: {
    root: {
      label: "English",
      lang: "en",
    },
    ja: {
      label: "Japanese",
      lang: "ja",
      link: "/ja/",
      description: "No-man's folly ドキュメンテーション",
      themeConfig: themeConfigJA,
    },
  },
  themeConfig: {
    ...themeConfig,
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/miyanokomiya/no-mans-folly",
      },
    ],
  },
});
