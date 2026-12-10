import { describe, expect, it } from 'vitest';

import { getProvider } from '@/lib/ai/providers';

describe('Anthropic provider defaults', () => {
  it('lists the latest Claude 5.5 models first with current token windows', () => {
    const models = getProvider('anthropic')?.models ?? [];

    expect(models.slice(0, 4).map((model) => model.id)).toEqual([
      'claude-opus-5-5',
      'claude-sonnet-5-5',
      'claude-haiku-5-5',
      'claude-fable-5-2',
    ]);
    for (const model of models.slice(0, 4)) {
      expect(model).toMatchObject({ contextWindow: 1000000, outputWindow: 128000 });
      expect(model.capabilities).toMatchObject({
        streaming: true,
        tools: true,
        vision: true,
        thinking: { toggleable: false, budgetAdjustable: false, defaultEnabled: true },
      });
    }
  });

  it('keeps the Claude 5 models with current token windows', () => {
    const models = getProvider('anthropic')?.models ?? [];

    expect(models.slice(4, 7)).toMatchObject([
      { id: 'claude-opus-5', contextWindow: 1000000, outputWindow: 128000 },
      { id: 'claude-sonnet-5', contextWindow: 1000000, outputWindow: 128000 },
      { id: 'claude-fable-5', contextWindow: 1000000, outputWindow: 128000 },
    ]);
    expect(models[6]?.capabilities?.thinking).toMatchObject({
      toggleable: false,
      budgetAdjustable: false,
      defaultEnabled: true,
    });
  });
});
