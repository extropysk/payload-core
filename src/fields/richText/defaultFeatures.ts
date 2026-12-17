import type { FeatureProviderServer } from '@payloadcms/richtext-lexical'

import {
  AlignFeature,
  BlockquoteFeature,
  BoldFeature,
  ChecklistFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  IndentFeature,
  InlineCodeFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  RelationshipFeature,
  StrikethroughFeature,
  SubscriptFeature,
  SuperscriptFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
} from '@payloadcms/richtext-lexical'

// The same features as with Lexical 0.11 under Payload 2 (renamed in Payload 3), plus the
// inline toolbar that Lexical 0.11 showed by default.
export const defaultPublicDemoFeatures: FeatureProviderServer<any, any, any>[] = [
  // Text formatting
  BoldFeature(),
  ItalicFeature(),
  UnderlineFeature(),
  StrikethroughFeature(),
  SubscriptFeature(),
  SuperscriptFeature(),
  InlineCodeFeature(),

  // Basic blocks
  ParagraphFeature(),
  HeadingFeature({
    enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'],
  }),
  BlockquoteFeature(),

  // Layout & alignment
  AlignFeature(),
  IndentFeature(),
  HorizontalRuleFeature(),

  // Lists
  UnorderedListFeature(),
  OrderedListFeature(),
  ChecklistFeature(),

  // Relationships & links
  LinkFeature({}),
  RelationshipFeature(),

  // Media
  UploadFeature(),

  // Toolbar
  InlineToolbarFeature(),
]
