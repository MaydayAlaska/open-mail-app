/** Le voci della barra delle categorie, con le loro icone. */
import React from 'react';
import { CATEGORIES, Category } from '../utils/categories';
import type { AppIconId } from '../data/appIcons';
import type { MailboxId } from '../types';
import { AppIcon } from './AppIcon';
import { t } from '../i18n';

const ICONS: Record<Category | 'all', AppIconId> = {
  all: 'categoryAll',
  primary: 'categoryPrimary',
  social: 'categorySocial',
  transactions: 'categoryTransactions',
  updates: 'categoryUpdates',
  promotions: 'categoryPromotions',
};

export const categoryBoxes = () =>
  [{ id: 'all' as const, label: 'category.all' as const }, ...CATEGORIES].map(({ id, label }) => ({
    id: id as string as MailboxId,
    label: t(label),
    icon: <AppIcon id={ICONS[id]} size={14} />,
  }));
