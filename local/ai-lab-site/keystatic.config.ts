import { config, fields, collection, singleton } from '@keystatic/core';
import { TOPIC_KEYS } from './src/lib/topics';

const quantOptions = ['Q2_K', 'Q3_K_M', 'Q4_K_M', 'Q5_K_M', 'Q6_K', 'Q8_0', 'F16'];
const hardwareOptions = ['RTX 4090', 'RTX 4070', 'M-series', 'CPU only'];

export default config({
  storage: { kind: 'local' },
  collections: {
    benchmarks: collection({
      label: 'Benchmarks',
      path: 'src/content/benchmarks/*',
      slugField: 'model',
      schema: {
        model: fields.slug({ name: { label: 'Model' } }),
        quant: fields.select({
          label: 'Quant',
          options: quantOptions.map((v) => ({ label: v, value: v })),
          defaultValue: 'Q4_K_M',
        }),
        hardware: fields.select({
          label: 'Hardware',
          options: hardwareOptions.map((v) => ({ label: v, value: v })),
          defaultValue: 'RTX 4090',
        }),
        tokPerSec: fields.number({ label: 'Tokens / second' }),
        ttftMs: fields.number({ label: 'TTFT (ms)' }),
        score: fields.number({ label: 'Score' }),
        method: fields.text({ label: 'Method' }),
        runDate: fields.date({ label: 'Run date' }),
        rawResults: fields.url({ label: 'Raw results URL' }),
        superseded: fields.checkbox({ label: 'Superseded' }),
      },
    }),
    research: collection({
      label: 'Research',
      path: 'src/content/research/*',
      format: { contentField: 'content' },
      slugField: 'title',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        question: fields.text({ label: 'Question', multiline: true }),
        status: fields.select({
          label: 'Status',
          options: ['draft', 'active', 'published', 'archived'].map((v) => ({ label: v, value: v })),
          defaultValue: 'draft',
        }),
        topics: fields.multiselect({
          label: 'Topics',
          options: TOPIC_KEYS.map((v) => ({ label: v, value: v })),
        }),
        project: fields.relationship({ label: 'Project', collection: 'projects' }),
        benchmarks: fields.multiRelationship({ label: 'Benchmarks', collection: 'benchmarks' }),
        content: fields.markdoc({ label: 'Findings' }),
      },
    }),
    blog: collection({
      label: 'Blog',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      slugField: 'title',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date' }),
        draft: fields.checkbox({ label: 'Draft' }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        topics: fields.multiselect({
          label: 'Topics',
          options: TOPIC_KEYS.map((v) => ({ label: v, value: v })),
        }),
        project: fields.relationship({ label: 'Project', collection: 'projects' }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
    tools: collection({
      label: 'Tools',
      path: 'src/content/tools/*',
      format: { contentField: 'content' },
      slugField: 'name',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        repo: fields.url({ label: 'Repo URL' }),
        install: fields.text({ label: 'Install command' }),
        version: fields.text({ label: 'Version' }),
        language: fields.text({ label: 'Language' }),
        status: fields.select({
          label: 'Status',
          options: ['active', 'paused', 'shipped', 'archived'].map((v) => ({ label: v, value: v })),
          defaultValue: 'active',
        }),
        project: fields.relationship({ label: 'Project', collection: 'projects' }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
    projects: collection({
      label: 'Projects',
      path: 'src/content/projects/*',
      format: { contentField: 'description' },
      slugField: 'title',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        goal: fields.text({ label: 'Goal', multiline: true }),
        status: fields.select({
          label: 'Status',
          options: ['active', 'paused', 'shipped', 'archived'].map((v) => ({ label: v, value: v })),
          defaultValue: 'active',
        }),
        started: fields.date({ label: 'Started' }),
        description: fields.markdoc({ label: 'Description' }),
      },
    }),
  },
  singletons: {
    profile: singleton({
      label: 'Profile',
      path: 'src/content/singletons/profile',
      format: { contentField: 'about' },
      schema: {
        name: fields.text({ label: 'Name' }),
        tagline: fields.text({ label: 'Tagline' }),
        about: fields.markdoc({ label: 'About' }),
        github: fields.url({ label: 'GitHub URL' }),
        x: fields.url({ label: 'X URL' }),
        huggingface: fields.url({ label: 'Hugging Face URL' }),
        email: fields.text({ label: 'Email' }),
      },
    }),
    now: singleton({
      label: 'Now',
      path: 'src/content/singletons/now',
      schema: {
        items: fields.array(fields.text({ label: 'Item' }), { label: 'Now items' }),
        updated: fields.date({ label: 'Updated' }),
      },
    }),
    hardwareRig: singleton({
      label: 'Hardware rig',
      path: 'src/content/singletons/hardware-rig',
      schema: {
        primary: fields.text({ label: 'Primary' }),
        laptop: fields.text({ label: 'Laptop' }),
        cpu: fields.text({ label: 'CPU' }),
        runtime: fields.text({ label: 'Runtime' }),
      },
    }),
  },
});
