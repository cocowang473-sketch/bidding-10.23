import { commonZh } from './common.zh';
import { commonEn } from './common.en';
import { sidebarZh } from './sidebar.zh';
import { sidebarEn } from './sidebar.en';
import { headerZh } from './header.zh';
import { headerEn } from './header.en';
import { appZh } from './app.zh';
import { appEn } from './app.en';
import { workbenchZh } from './workbench.zh';
import { workbenchEn } from './workbench.en';
import { modalsZh } from './modals.zh';
import { modalsEn } from './modals.en';
import { dualDbZh } from './dualDb.zh';
import { dualDbEn } from './dualDb.en';
import { rfqZh } from './rfq.zh';
import { rfqEn } from './rfq.en';
import { configZh } from './config.zh';
import { configEn } from './config.en';
import { historyZh } from './history.zh';
import { historyEn } from './history.en';
import { tenderHubZh } from './tenderHub.zh';
import { tenderHubEn } from './tenderHub.en';
import { noticeZh } from './notice.zh';
import { noticeEn } from './notice.en';
import { instructionsZh } from './instructions.zh';
import { instructionsEn } from './instructions.en';
import { matrixZh } from './matrix.zh';
import { matrixEn } from './matrix.en';
import { attachmentManagerZh } from './attachmentManager.zh';
import { attachmentManagerEn } from './attachmentManager.en';
import { authZh } from './auth.zh';
import { authEn } from './auth.en';
import type { NestedKey } from '../types';

export const zh = {
  common: commonZh,
  sidebar: sidebarZh,
  header: headerZh,
  app: appZh,
  workbench: workbenchZh,
  modals: modalsZh,
  dualDb: dualDbZh,
  rfq: rfqZh,
  config: configZh,
  history: historyZh,
  tenderHub: tenderHubZh,
  notice: noticeZh,
  instructions: instructionsZh,
  matrix: matrixZh,
  attachmentManager: attachmentManagerZh,
  auth: authZh,
} as const;

export const en = {
  common: commonEn,
  sidebar: sidebarEn,
  header: headerEn,
  app: appEn,
  workbench: workbenchEn,
  modals: modalsEn,
  dualDb: dualDbEn,
  rfq: rfqEn,
  config: configEn,
  history: historyEn,
  tenderHub: tenderHubEn,
  notice: noticeEn,
  instructions: instructionsEn,
  matrix: matrixEn,
  attachmentManager: attachmentManagerEn,
  auth: authEn,
} as const;

export type Dict = typeof zh;
export type TKey = NestedKey<Dict>;
