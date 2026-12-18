import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import grade from './grade.ts';

const EXAMPLES_FOLDER = 'evals/skills/example/graders/code/echoes-the-message/examples';

const example = (name: string): string => readFileSync(path.join(EXAMPLES_FOLDER, name), 'utf8');

const config = { text: 'say hello' };

describe('success cases', () => {
  describe('echoes-the-message', () => {
    it('passes when the reply contains the text', () => {
      // ARRANGE
      const output = example('says-the-message.md');

      // ACT
      const result = grade(output, { config });

      // ASSERT
      expect(result).toMatchObject({ pass: true, score: 1 });
    });
  });
});

describe('failure cases', () => {
  describe('echoes-the-message', () => {
    it('fails when the reply lacks the text, and says why', () => {
      // ARRANGE
      const output = example('says-something-else.md');
      const explanation = 'does not contain';

      // ACT
      const result = grade(output, { config });

      // ASSERT
      expect(result.pass).toBe(false);
      expect(result.reason).toContain(explanation);
    });
  });
});

describe('edge cases', () => {
  describe('echoes-the-message', () => {
    it('fails when the reply has the text in other letter case', () => {
      // ARRANGE
      const output = example('says-the-message-in-capitals.md');

      // ACT
      const result = grade(output, { config });

      // ASSERT
      expect(result.pass).toBe(false);
    });

    it('fails when the assertion names no text', () => {
      // ARRANGE
      const output = example('says-the-message.md');

      // ACT
      const result = grade(output, {});

      // ASSERT
      expect(result.pass).toBe(false);
    });
  });
});
