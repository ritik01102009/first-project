"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { OtariChatbot } from "@/components/OtariChatbot";
import { SakuraOverlay } from "@/components/sakura-overlay";
import { useLanguage } from "@/components/providers/language-provider";
import { Heart, Shield, Globe, Bot } from "lucide-react";

export default function Home() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Ambient Drifting Sakura Blossom Animation */}
      <SakuraOverlay />

      {/* Header */}
      <Navbar activeTab="dashboard" setActiveTab={() => {}} />

      {/* Main Content - freellmapi AI Chat Hero */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-8">
        {/* Hero Section - freellmapi AI */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border border-emerald-200/30 dark:border-emerald-900/30 mb-4 text-sm font-semibold">
            <Bot className="w-4 h-4" />
            <span>Powered by freellmapi</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black text-slate-800 dark:text-slate-100 tracking-tight mb-6">
            {language === "ja" ? "freellmapi AI チャット" : "freellmapi AI Chat"}
          </h1>
          <p className="text-lg lg:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {language === "ja"
              ? "フリルAI APIに接続した知能チャットアシスタント。質問、相談、創作、アイデア出しなど、あらゆる会話をサポートします。"
              : "FreeLLM API connected AI chat assistant. Questions, consultations, ideation, brainstorming — all your conversations supported."}
          </p>
        </div>

        {/* freellmapi Chat Panel */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-8 lg:p-12 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">
                  {language === "ja" ? "freellmapi チャット" : "freellmapi Chat"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === "ja" ? "フリルAI API 接続チャットアシスタント" : "Connected to freellmapi API"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {language === "ja" ? "オンライン" : "Online"}
              </span>
            </div>
          </div>
          <OtariChatbot />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
          <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-4">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">
              {language === "ja" ? "プライバシー第一" : "Privacy First"}
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {language === "ja"
                ? "会話データは安全に処理されます。freellmapi経由でエンドツーエンドの保護を実現。"
                : "Conversation data processed securely. End-to-end protection via freellmapi."}
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center mb-4">
              <Bot className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">
              {language === "ja" ? "多言語対応" : "Multilingual"}
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {language === "ja"
                ? "日本語、英語など複数の言語で自然な会話が可能です。"
                : "Natural conversation in Japanese, English, and multiple languages."}
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-4">
              <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">
              {language === "ja" ? "フリルAI接続" : "freellmapi Connected"}
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {language === "ja"
                ? "freellmapiエンドポイント経由でAIモデルにアクセス。高速・信頼性の高い推論。"
                : "Access AI models via freellmapi endpoint. Fast, reliable inference."}
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm py-8 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline mx-0.5" />
            <span>{language === "ja" ? "安心・正確な設計で" : "Built with precision &"}</span>
          </div>
          <span>© {new Date().getFullYear()} freellmapi AI Chat</span>
          {/* Quick Language Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setLanguage("ja")}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                language === "ja"
                  ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
              aria-label="日本語"
            >
              日本語
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                language === "en"
                  ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
              aria-label="English"
            >
              EN
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
