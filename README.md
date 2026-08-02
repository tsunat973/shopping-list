# 🛒 Shopping List App

React の主要な Hooks(useState, useEffect, useReducer, useContext)を実践的に学ぶために作成した、シンプルな買い物リスト管理アプリです。

## 概要

- 買い物リストへの項目の追加・削除
- チェックボックスで購入済み状態を切り替え(取り消し線表示)
- リロードしてもデータが消えない(localStorage連携)
- ライトモード/ダークモードの切り替え

## 使用技術

- React (Vite)
- **useReducer**: 追加・削除・完了切り替えのロジックを1箇所に集約して管理
- **useEffect**: リストの状態をlocalStorageに自動保存、初期表示時のデータ読み込み
- **useContext**: テーマ(ライト/ダーク)の状態をコンポーネントツリー全体で共有し、prop drillingを回避
- **useState**: フォーム入力値の管理

## 学んだこと・工夫した点

- `useState` の直接指定更新(`setCount(count + 1)`)と関数形式更新(`setCount(prev => prev + 1)`)の違いを検証し、連続更新時に意図した結果を得るには関数形式が必須であることを確認
- `useEffect` のクリーンアップ関数の必要性を、`setInterval` を使ったタイマー実装を通じて体感(クリーンアップを忘れるとタイマーが増殖するバグを実際に発生させて理解)
- `localStorage` からの初期値読み込みは `useEffect` ではなく `useReducer` の第3引数(初期化関数)を使うことで、初回レンダリング時の画面のチラつきを防止
- `useReducer` を用いて、複数の状態更新パターン(追加・削除・完了切り替え)を1つの `reducer` 関数にまとめ、ロジックの見通しを改善
- `useContext` を使い、`props` のバケツリレー(prop drilling)なしにテーマ情報を任意の子コンポーネントから参照できる構成を実装

## セットアップ

\`\`\`bash
npm install
npm run dev
\`\`\`