import test from 'node:test'
import assert from 'node:assert/strict'
import { checkFit, findEvidence } from '../lib/fit.js'

test('matches with evidence and reports gaps', () => {
  const r = checkFit('React, AWS Lambda, Kubernetes and Golang')
  assert.deepEqual(r.evidence.map((e) => e.skill), ['React', 'AWS', 'AWS Lambda'])
  assert.deepEqual(r.gaps, ['Kubernetes', 'Go'])
})

test('avoids false matches', () => {
  assert.equal(checkFit('JavaScript only').evidence.some((e) => e.skill === 'Java'), false)
  assert.equal(checkFit('React Native').evidence.some((e) => e.skill === 'React'), false)
  assert.equal(checkFit('You will go far and rest well').recognised, 0)
})

test('separates listed-only skills and unknown names', () => {
  assert.equal(findEvidence('Docker').status, 'listed')
  assert.equal(findEvidence('nonsense'), null)
  assert.equal(checkFit('').recognised, 0)
})

test('ignores everyday words that look like technologies', () => {
  assert.equal(checkFit('Spring 2027 start. Move swiftly and spark ideas at example.net').recognised, 0)
})

test('credits skills proven by a more specific mention', () => {
  const r = checkFit('JavaScript, SQL, LLMs, machine learning and REST/GraphQL')
  assert.deepEqual(r.gaps, [])
  assert.equal(r.evidence.length, r.recognised)
})
