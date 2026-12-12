// Each horizontal axis varies only the first input. Units belong to the controls,
// so changing the second input redraws the entire counterfactual curve.
export type Input = [label: string, unit: string, min: number, max: number, step: number, initial: number]
export interface Model {
  title: string
  prompt: string
  x: Input
  y: Input
  result: string
  unit: string
  calc: (x: number, y: number) => number
  explain: (x: number, y: number, result: number) => string
  tryNext: string
}
export interface Decision {
  title: string
  prompt: string
  start: string
  options: [action: string, outcome: string, reason: string][]
  tryNext: string
}

import { finance } from './finance'
import { management } from './management'
import { strategy } from './strategy'
import { assurance } from './assurance'
import { publicSector } from './publicSector'
import { other } from './other'

const registry: Record<string, Model | Decision> = { ...finance, ...management, ...strategy, ...assurance, ...publicSector, ...other }
export const lessonByKey = (key: string): Model | Decision | undefined => registry[key]
