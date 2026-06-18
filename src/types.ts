/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FactItem {
  id: string;
  text: string;
}

export interface UsefulLink {
  id: string;
  text: string;
  targetId: string;
  externalUrl?: string;
}

export interface WorkCardItem {
  id: string;
  title: string;
  text: string;
  iconName: string;
}

export interface FeedbackData {
  name: string;
  email: string;
  comment: string;
}

export interface SourceLink {
  id: string;
  text: string;
  url: string;
}
