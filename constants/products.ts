
import type { Product } from '../types';

export const PRODUCTS_DATA: Product[] = [
  {
    key: 'trendpulse',
    name: 'TrendPulse AI',
    description: 'Analyzes current social media trends and suggests viral content ideas for your niche.',
    fields: [
      { type: 'select', name: 'platform', label: 'Social Platform', options: ['Instagram Reels', 'TikTok', 'YouTube Shorts'], required: true },
      { type: 'text', name: 'niche', label: 'Your Niche (e.g., fitness, cooking)', placeholder: 'e.g., Vegan Cooking', required: true },
      { type: 'textarea', name: 'extraHints', label: 'Extra Hints', placeholder: 'Any specific topics or competitors to analyze...' },
    ],
  },
  {
    key: 'contentforge',
    name: 'ContentForge',
    description: 'Generates engaging posts, captions, and descriptions for your content.',
    fields: [
      { type: 'select', name: 'contentType', label: 'Content Type', options: ['Instagram Caption', 'Blog Post Intro', 'Tweet Thread'], required: true },
      { type: 'text', name: 'topic', label: 'Topic', placeholder: 'e.g., "Benefits of morning yoga"', required: true },
      { type: 'select', name: 'tone', label: 'Tone of Voice', options: ['Witty', 'Professional', 'Inspirational', 'Casual'], required: true },
    ],
  },
  {
    key: 'ai_critic',
    name: 'AI Critic',
    description: 'Get constructive feedback on your content ideas or drafts before you post.',
    fields: [
      { type: 'textarea', name: 'content_draft', label: 'Your Content Draft or Idea', placeholder: 'Paste your text or describe your video idea here...', required: true },
      { type: 'select', name: 'feedback_focus', label: 'Focus Area', options: ['Engagement Potential', 'Clarity & Flow', 'Originality'], required: true },
    ],
  },
  {
    key: 'engagemax',
    name: 'EngageMax',
    description: 'Creates interactive polls, quizzes, and questions to boost audience engagement.',
    fields: [
      { type: 'text', name: 'topic', label: 'Topic for Interaction', placeholder: 'e.g., "My new sneaker collection"', required: true },
      { type: 'select', name: 'interaction_type', label: 'Interaction Type', options: ['Poll', 'Quiz (This or That)', 'Open Question'], required: true },
    ],
  },
  {
    key: 'adgenius',
    name: 'AdGenius',
    description: 'Crafts compelling ad copy for your social media campaigns.',
    fields: [
        { type: 'text', name: 'product_name', label: 'Product/Service Name', placeholder: 'e.g., "Aura Yoga Mats"', required: true },
        { type: 'textarea', name: 'product_description', label: 'Product Description', placeholder: 'Eco-friendly, non-slip mats...', required: true },
        { type: 'text', name: 'target_audience', label: 'Target Audience', placeholder: 'e.g., "Yoga enthusiasts, eco-conscious buyers"', required: true },
    ],
  },
  {
    key: 'growthhacker',
    name: 'GrowthHacker',
    description: 'Generates a personalized growth strategy with actionable steps for your blog.',
    fields: [
        { type: 'text', name: 'current_followers', label: 'Current Follower Count', placeholder: 'e.g., 1500', required: true },
        { type: 'text', name: 'goal_followers', label: 'Follower Goal', placeholder: 'e.g., 10000', required: true },
        { type: 'select', name: 'platform', label: 'Primary Platform', options: ['Instagram', 'TikTok', 'Blog/Website'], required: true },
    ],
  },
  {
    key: 'ai_avatar',
    name: 'AI Avatar',
    description: 'Creates a unique digital persona and brand voice for your online presence.',
    fields: [
        { type: 'textarea', name: 'core_values', label: 'Your Core Values & Beliefs', placeholder: 'e.g., "Authenticity, positivity, continuous learning"', required: true },
        { type: 'text', name: 'keywords', label: 'Keywords Describing You', placeholder: 'e.g., "Tech, minimalist, creative"', required: true },
    ],
  },
  {
    key: 'monetizemind',
    name: 'MonetizeMind',
    description: 'Identifies potential monetization strategies tailored to your audience and content.',
    fields: [
        { type: 'text', name: 'niche', label: 'Your Niche', placeholder: 'e.g., "DIY Home Decor"', required: true },
        { type: 'text', name: 'audience_size', label: 'Audience Size', placeholder: 'e.g., "25,000"', required: true },
        { type: 'textarea', name: 'content_examples', label: 'Examples of Your Top Content', placeholder: 'Link to posts or describe them...', required: true },
    ],
  },
  {
    key: 'clipsync',
    name: 'ClipSync',
    description: 'Finds trending audio and suggests how to adapt it for your Reels or TikToks.',
    fields: [
        { type: 'text', name: 'niche', label: 'Your Niche', placeholder: 'e.g., "Travel Vlogging"', required: true },
        { type: 'select', name: 'video_style', label: 'Your Video Style', options: ['Cinematic', 'Comedic', 'Tutorial', 'Vlog'], required: true },
    ],
  },
  {
    key: 'scriptforge',
    name: 'ScriptForge',
    description: 'Writes complete video scripts for short-form content with hooks and CTAs.',
    fields: [
        { type: 'text', name: 'video_topic', label: 'Video Topic', placeholder: 'e.g., "3 common workout mistakes"', required: true },
        { type: 'text', name: 'video_length', label: 'Target Length (in seconds)', placeholder: 'e.g., 30', required: true },
        { type: 'text', name: 'cta', label: 'Call to Action', placeholder: 'e.g., "Follow for more tips!"', required: true },
    ],
  },
  {
    key: 'stories_converter',
    name: 'Stories Converter',
    description: 'Repurposes your existing content (blog posts, tweets) into engaging story sequences.',
    fields: [
        { type: 'textarea', name: 'source_content', label: 'Paste Your Content Here', placeholder: 'Link to a blog post or paste text...', required: true },
        { type: 'select', name: 'platform', label: 'Target Platform', options: ['Instagram Stories', 'Facebook Stories'], required: true },
    ],
  },
  {
    key: 'brand_voice',
    name: 'Brand Voice AI',
    description: 'Analyzes your writing to define and maintain a consistent brand voice.',
    fields: [
        { type: 'textarea', name: 'writing_sample', label: 'Your Writing Sample (min. 100 words)', placeholder: 'Paste a recent blog post or a few captions...', required: true },
    ],
  },
];
