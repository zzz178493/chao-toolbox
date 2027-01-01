"use strict";
const { contextBridge, ipcRenderer } = require("electron");

// 渲染进程唯一的对外通道；不开 nodeIntegration。
contextBridge.exposeInMainWorld("hs", {
  state: () => ipcRenderer.invoke("tool:state"),
  install: (targetId, promptFile) => ipcRenderer.invoke("tool:install", targetId, promptFile),
  uninstall: (targetId) => ipcRenderer.invoke("tool:uninstall", targetId),
  restartCodex: () => ipcRenderer.invoke("tool:restartCodex"),
  listSkills: () => ipcRenderer.invoke("tool:skills:list"),
  saveSkills: (disabled) => ipcRenderer.invoke("tool:skills:save", disabled),
  setAutoInstall: (v) => ipcRenderer.invoke("tool:autoInstall", v),
  pickMarkdown: () => ipcRenderer.invoke("tool:pickMarkdown"),
  targetPaths: () => ipcRenderer.invoke("tool:targetPaths"),
  openQQ: (url) => ipcRenderer.invoke("tool:openQQ", url),
  agarmor: (action, opts) => ipcRenderer.invoke("tool:agarmor", action, opts),
  dshPurge: (action) => ipcRenderer.invoke("tool:dshpurge", action),
  onDshLog: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:dsh-log", h);
    return () => ipcRenderer.removeListener("tool:dsh-log", h);
  },
  onDshStatus: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:dsh-status", h);
    return () => ipcRenderer.removeListener("tool:dsh-status", h);
  },
  onAgarmorLog: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:agarmor-log", h);
    return () => ipcRenderer.removeListener("tool:agarmor-log", h);
  },
  onAgarmorStatus: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:agarmor-status", h);
    return () => ipcRenderer.removeListener("tool:agarmor-status", h);
  },
  quit: () => ipcRenderer.invoke("tool:quit"),
  win: (action) => ipcRenderer.invoke("tool:win", action),

  onLog: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:log", h);
    return () => ipcRenderer.removeListener("tool:log", h);
  },
  onStatus: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:status", h);
    return () => ipcRenderer.removeListener("tool:status", h);
  },
  onNotify: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on("tool:notify", h);
    return () => ipcRenderer.removeListener("tool:notify", h);
  },
});

// 技能库板块（内置技能 / REA 分析 / 目录诊断 / 本地检查）：暴露 window.chaoWorkbench
require("../github-library/preload.cjs");
