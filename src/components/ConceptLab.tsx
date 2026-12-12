import { lessonByKey } from './concept-labs/lessons'
import { Lab } from './concept-labs/Lab'

export function hasConceptLab(courseCode: string, tm: number) {
  const key = courseCode + '/' + tm
  return Boolean(lessonByKey(key))
}

export default function ConceptLab({ courseCode, tm }: { courseCode: string; tm: number }) {
  const key = courseCode + '/' + tm
  const lesson = lessonByKey(key)
  return lesson ? <Lab key={key} lesson={lesson} /> : null
}
