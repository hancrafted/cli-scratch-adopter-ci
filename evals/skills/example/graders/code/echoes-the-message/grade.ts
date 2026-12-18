import type { Grader } from '../../../../../harness/graders/grader.types.ts';
import { verdict } from '../../../../../harness/graders/verdict.pure.ts';

const NEEDS_TEXT = 'the assertion needs config.text, the text the reply must contain';

const grade: Grader = (output, context) => {
  const text = context.config?.text;
  if (typeof text !== 'string' || text === '') return verdict(false, NEEDS_TEXT);
  if (output.includes(text)) return verdict(true, `the reply contains "${text}"`);
  return verdict(false, `the reply does not contain "${text}"`);
};

export default grade;
